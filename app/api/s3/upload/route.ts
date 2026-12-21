import { env } from "@/lib/env";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";
import z from "zod";
import { v4 as uuidv4 } from 'uuid';
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { s3 } from "@/lib/s3client";
import arcjet, { detectBot, fixedWindow } from "@/lib/arcjet";
import { requireAdmin } from "@/app/data/admin/require-admin";

const aj = arcjet.withRule(
    fixedWindow({
        mode: 'LIVE',
        window: '1m',
        max: 11,
    })
);

export const fileUploadSchema = z.object({
    fileName: z.string().min(1, { message: "A file name is required." }),
    contentType: z.string().min(1, { message: "Content type is required." }),
    size: z.number().min(1, { message: "Size is required." }),
    isImage: z.boolean(),
});

export async function POST(request: Request) {
    const session = await requireAdmin();
    try {
        const decision = await aj.protect(request, {
            fingerprint: session?.user.id as string,
        });
        if (decision.isDenied()) {
            return NextResponse.json(
                { error: "The maximum number of requests to upload a file is exceeded." },
                { status: 429 }
            );
        }
        const body = await request.json();
        const validation = fileUploadSchema.safeParse(body);
        if (!validation.success) {
            return NextResponse.json(
                { error: "Missing or invalid object key, please try again." },
                { status: 400 }
            );
        }
        const { fileName, contentType, size } = validation.data;
        const uniqueKey = `${uuidv4()}-${fileName}`;
        const command = new PutObjectCommand({
            Bucket: env.NEXT_PUBLIC_AWS_S3_BUCKET,
            ContentType: contentType,
            ContentLength: size,
            Key: uniqueKey
        });
        const presignedUrl = await getSignedUrl(s3, command, {
            expiresIn: 360, // URL expires in 6 minutes
        });
        const response = {
            presignedUrl,
            key: uniqueKey,
        };
        return NextResponse.json(response);
    } catch {
        return NextResponse.json(
            { error: "Something went wrong. Please try again or check the function 'POST'." },
            { status: 500 }
        );
    }
}