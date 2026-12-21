"use server";

import { requireAdmin } from "@/app/data/admin/require-admin";
import arcjet, { detectBot, fixedWindow } from "@/lib/arcjet";
import { prisma } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { ApiResponse } from "@/lib/types";
import { courseSchema, CourseSchemaType } from "@/lib/zodSchemas";
import { request } from "@arcjet/next";

const aj = arcjet.withRule(
    fixedWindow({
        mode: 'LIVE',
        window: '1m',
        max: 11,
    })
);

export async function createCourse(values: CourseSchemaType): Promise<ApiResponse> {
    const session = await requireAdmin();
    try {
        const req = await request();
        const decision = await aj.protect(req, {
            fingerprint: session.user.id,
        });
        if (decision.isDenied()) {
            if (decision.reason.isRateLimit()) {
                return {
                    status: "error",
                    message: "The user sends too many requests; it might be a malicious user.",
                };
            } else {
                return {
                    status: "error",
                    message: "Something went wrong; it might be a bot.",
                };
            }
        }
        const validation = courseSchema.safeParse(values);
        if (!validation.success) {
            return {
                status: "error",
                message: "Invalid data. Please try again or check the function 'createCourse'.",
            };
        }
        const data = await stripe.products.create({
            name: validation.data.title,
            description: validation.data.smallDescription,
            default_price_data: {
                currency: 'inr',
                unit_amount: validation.data.price * 100,
            }
        });
        await prisma.course.create({
            data: {
                ...validation.data,
                userId: session?.user.id as string,
                priceId: data.default_price as string,
            },
        });
        return {
            status: "success",
            message: "Course created.",
        };
    } catch {
        return {
            status: "error",
            message: "Something went wrong. Please try again or check the function 'createCourse'.",
        };
    }
}