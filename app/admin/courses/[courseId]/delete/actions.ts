"use server";

import { requireAdmin } from "@/app/data/admin/require-admin";
import arcjet, { detectBot, fixedWindow } from "@/lib/arcjet";
import { prisma } from "@/lib/db";
import { ApiResponse } from "@/lib/types";
import { request } from "@arcjet/next";
import { revalidatePath } from "next/cache";

const aj = arcjet.withRule(
    fixedWindow({
        mode: 'LIVE',
        window: '1m',
        max: 11,
    })
);

export async function deleteCourse(courseId: string): Promise<ApiResponse> {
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
        await prisma.course.delete({
            where: {
                id: courseId
            }
        });
        revalidatePath("/admin/courses");
        return {
            status: "success",
            message: "Course deleted.",
        };
    } catch {
        return {
            status: "error",
            message: "Failed to delete the course. Please try again or check the function 'deleteCourse'.",
        };
    }
}