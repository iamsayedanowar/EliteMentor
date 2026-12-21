"use client";

import { tryCatch } from "@/hooks/try-catch";
import { useTransition } from "react";
import { enrollInCourseAction } from "../actions";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Loader2Icon, ShoppingBagIcon } from "lucide-react";

export function EnrollmentButton({ courseId }: { courseId: string; }) {
    const [isPending, startTransition] = useTransition();
    function onSubmit() {
        startTransition(async () => {
            const { data: result, error } = await tryCatch(enrollInCourseAction(courseId));
            if (error) {
                toast.error("Something went wrong. Please try again or check the function 'EnrollmentButton'.");
                return;
            }
            if (result.status === "success") {
                toast.success(result.message);
            } else if (result.status === "error") {
                toast.error(result.message);
            }
        });
    }
    return (
        <Button onClick={onSubmit} disabled={isPending} className="w-full">
            {isPending ? (
                <>
                    <Loader2Icon className="size-4 animate-spin" />
                    Enroll now
                </>
            ) : (
                <>
                    <ShoppingBagIcon className="size-4" />
                    Enroll now
                </>
            )}
        </Button>
    );
}