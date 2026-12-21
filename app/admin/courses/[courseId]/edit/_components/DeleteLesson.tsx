import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { tryCatch } from "@/hooks/try-catch";
import { Loader2Icon, Trash2Icon } from "lucide-react";
import { useState, useTransition } from "react";
import { deleteLesson } from "../actions";
import { toast } from "sonner";

export function DeleteLesson({ chapterId, courseId, lessonId }: { chapterId: string; courseId: string; lessonId: string; }) {
    const [open, setOpen] = useState(false);
    const [isPending, startTransition] = useTransition();
    async function onSubmit() {
        startTransition(async () => {
            const { data: result, error } = await tryCatch(deleteLesson({ chapterId, courseId, lessonId }));
            if (error) {
                toast.error("Something went wrong. Please try again or check the function 'DeleteLesson'.");
                return;
            }
            if (result.status === "success") {
                toast.success(result.message);
                setOpen(false);
            } else if (result.status === "error") {
                toast.error(result.message);
            }
        });
    }
    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Trash2Icon className="size-4 text-destructive" />
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        Are you sure you want to delete this lesson ?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete this lesson.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>
                        Cancel
                    </AlertDialogCancel>
                    <Button variant="destructive" onClick={onSubmit} disabled={isPending}>
                        {isPending ? (
                            <>
                                <Loader2Icon className="animate-spin size-4" />
                                Deleting...
                            </>
                        ) : (
                            <>
                                <Trash2Icon className="size-4" />
                                Delete
                            </>
                        )}
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}