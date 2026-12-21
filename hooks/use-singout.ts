"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useSignOut() {
    const router = useRouter();
    const handleSignOut = async function signOut() {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/login");
                },
                onError: () => {
                    toast.error("Something went wrong. Please try again or check the function 'useSignOut'.");
                }
            },
        });
    };
    return handleSignOut;
}