import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { tryCatch } from "@/hooks/try-catch";
import { lessonSchema, LessonSchemaType } from "@/lib/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2Icon, PlusIcon } from "lucide-react";
import { useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { createLesson } from "../actions";
import { toast } from "sonner";

export function NewLessonModal({ courseId, chapterId }: { courseId: string; chapterId: string; }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isPending, startTransition] = useTransition();
    const form = useForm<LessonSchemaType>({
        resolver: zodResolver(lessonSchema) as any,
        defaultValues: {
            name: "",
            courseId: courseId,
            chapterId: chapterId,
        },
    });
    async function onSubmit(values: LessonSchemaType) {
        startTransition(async () => {
            const { data: result, error } = await tryCatch(createLesson(values));
            if (error) {
                toast.error("Something went wrong. Please try again or check the function 'NewLessonModal'.");
                return;
            }
            if (result.status === "success") {
                toast.success(result.message);
                form.reset();
                setIsOpen(false);
            } else if (result.status === "error") {
                toast.error(result.message);
            }
        });
    }
    function handleOpenChange(open: boolean) {
        if (!open) form.reset();
        setIsOpen(open);
    }
    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Button variant="outline" className="gap-2 w-full">
                    <PlusIcon className="size-4" />
                    Add Lesson
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-106.25">
                <DialogHeader>
                    <DialogTitle>
                        Create a new lesson
                    </DialogTitle>
                    <DialogDescription>
                        What would you like to name your lesson ?
                    </DialogDescription>
                </DialogHeader>
                <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
                    <Controller control={form.control} name="name" render={({ field }) => (
                        <Field>
                            <FieldLabel>
                                Name
                            </FieldLabel>
                            <FieldContent>
                                <Input placeholder="Name" {...field} />
                            </FieldContent>
                        </Field>
                    )} />
                    <DialogFooter>
                        <Button type="submit" className="w-full" disabled={isPending}>
                            {isPending ? (
                                <>
                                    <Loader2Icon className="animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                <>
                                    Create Lesson
                                </>
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}