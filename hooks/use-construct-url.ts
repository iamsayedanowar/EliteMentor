import { env } from "@/lib/env";

export function useConstructUrl(key: string): string {
    if (!key) return "";
    return `https://${env.NEXT_PUBLIC_AWS_S3_BUCKET}.t3.tigrisfiles.io/${key}`;
}