import { requireAdmin } from "@/app/data/admin/require-admin";
import arcjet, { detectBot, fixedWindow } from "@/lib/arcjet";
import { env } from "@/lib/env";
import { s3 } from "@/lib/s3client";
import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";

const aj = arcjet.withRule(
    fixedWindow({
        mode: 'LIVE',
        window: '1m',
        max: 11,
    })
);

export async function DELETE(request: Request) {
    const session = await requireAdmin();
    try {
        const decision = await aj.protect(request, {
            fingerprint: session?.user.id as string,
        });
        if (decision.isDenied()) {
            return NextResponse.json(
                { error: "The maximum number of requests to delete this file is exceeded." },
                { status: 429 }
            );
        }
        const body = await request.json();
        const key = body.key;
        if (!key) {
            return NextResponse.json(
                { error: "Missing or invalid object key, please try again." },
                { status: 400 }
            );
        }
        const command = new DeleteObjectCommand({
            Bucket: env.NEXT_PUBLIC_AWS_S3_BUCKET,
            Key: key,
        });
        await s3.send(command);
        return NextResponse.json(
            { message: "File deleted." },
            { status: 200 }
        );
    } catch {
        return NextResponse.json(
            { error: "Something went wrong. Please try again or check the function 'DELETE'." },
            { status: 500 }
        );
    }
}