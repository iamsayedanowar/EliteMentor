import { createEnv } from "@t3-oss/env-nextjs";
import * as z from "zod";

export const env = createEnv({
    server: {
        DATABASE_URL: z.url(),
        BETTER_AUTH_SECRET: z.string().min(1),
        BETTER_AUTH_URL: z.url(),
        ARCJET_KEY: z.string().min(1),
        GOOGLE_CLIENT_ID: z.string().min(1),
        GOOGLE_CLIENT_SECRET: z.string().min(1),
        AWS_ACCESS_KEY_ID: z.string().min(1),
        AWS_SECRET_ACCESS_KEY: z.string().min(1),
        AWS_ENDPOINT_URL_S3: z.string().min(1),
        AWS_ENDPOINT_URL_IAM: z.string().min(1),
        AWS_REGION: z.string().min(1),
        SSK: z.string().min(1),
        STRIPE_WEBHOOK_SECRET: z.string().min(1),

    },
    client: {
        NEXT_PUBLIC_AWS_S3_BUCKET: z.string().min(1),
    },
    experimental__runtimeEnv: {
        NEXT_PUBLIC_AWS_S3_BUCKET: process.env.NEXT_PUBLIC_AWS_S3_BUCKET
    }
});