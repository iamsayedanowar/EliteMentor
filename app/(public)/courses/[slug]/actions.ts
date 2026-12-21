"use server";

import { requireUser } from "@/app/data/user/require-user";
import arcjet, { fixedWindow } from "@/lib/arcjet";
import { prisma } from "@/lib/db";
import { env } from "@/lib/env";
import { stripe } from "@/lib/stripe";
import { ApiResponse } from "@/lib/types";
import { request } from "@arcjet/next";
import { redirect } from "next/navigation";
import Stripe from "stripe";

const aj = arcjet.withRule(
    fixedWindow({
        mode: 'LIVE',
        window: '1m',
        max: 11
    })
);

export async function enrollInCourseAction(courseId: string): Promise<ApiResponse | never> {
    const user = await requireUser();
    let checkoutSessionUrl: string;
    try {
        const req = await request();
        const decision = await aj.protect(req, {
            fingerprint: user.id,
        });
        if (decision.isDenied()) {
            return {
                status: "error",
                message: "The user sends too many requests; it might be a malicious user.",
            };
        }
        const course = await prisma.course.findUnique({
            where: {
                id: courseId,
            },
            select: {
                id: true,
                title: true,
                price: true,
                slug: true,
            },
        });
        if (!course) {
            return {
                status: "error",
                message: "Course not found",
            };
        }
        let stripeId: string;
        const userWithStripeCustomerId = await prisma.user.findUnique({
            where: {
                id: user.id,
            },
            select: {
                stripeId: true,
            },
        });
        if (userWithStripeCustomerId?.stripeId) {
            stripeId = userWithStripeCustomerId.stripeId;
        } else {
            const customer = await stripe.customers.create({
                email: user.email,
                name: user.name,
                metadata: {
                    userId: user.id,
                },
            });
            stripeId = customer.id;
            await prisma.user.update({
                where: {
                    id: user.id,
                },
                data: {
                    stripeId: stripeId,
                }
            });
        }
        const result = await prisma.$transaction(async (tx) => {
            const exisitingEnrollment = await tx.enrollment.findUnique({
                where: {
                    userId_courseId: {
                        userId: user.id,
                        courseId: courseId,
                    }
                },
                select: {
                    status: true,
                    id: true,
                }
            });
            if (exisitingEnrollment?.status === "Active") {
                return {
                    status: "error",
                    message: "You are already enrolled in this course",
                };
            }
            let enrollment;
            if (exisitingEnrollment) {
                enrollment = await tx.enrollment.update({
                    where: {
                        id: exisitingEnrollment.id
                    },
                    data: {
                        amount: course.price,
                        status: "Pending",
                        updatedAt: new Date()
                    }
                });
            } else {
                enrollment = await tx.enrollment.create({
                    data: {
                        userId: user.id,
                        courseId: course.id,
                        amount: course.price,
                        status: "Pending",
                    }
                });
            }
            const checkoutSession = await stripe.checkout.sessions.create({
                customer: stripeId,
                line_items: [
                    {
                        price: "price_1TZQ9VGzPtdCxJauY4SKvs1a",
                        quantity: 1,
                    }
                ],
                mode: "payment",
                success_url: `${env.BETTER_AUTH_URL}/payment/success`,
                cancel_url: `${env.BETTER_AUTH_URL}/payment/cancel`,
                metadata: {
                    userId: user.id,
                    courseId: course.id,
                    enrollmentId: enrollment.id,
                }
            });
            return {
                enrollment: enrollment,
                checkoutSessionUrl: checkoutSession.url,
            };
        });
        checkoutSessionUrl = result.checkoutSessionUrl as string;
    } catch (error) {
        if (error instanceof Stripe.errors.StripeError) {
            return {
                status: "error",
                message: error.message,
            };
        }
        return {
            status: "error",
            message: "Failed to enroll in course",
        };
    }
    redirect(checkoutSessionUrl);
}