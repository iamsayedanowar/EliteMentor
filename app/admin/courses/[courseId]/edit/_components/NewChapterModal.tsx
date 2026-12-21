import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { tryCatch } from "@/hooks/try-catch";
import { chapterSchema, ChapterSchemaType } from "@/lib/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2Icon, PlusIcon } from "lucide-react";
import { useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { createChapter } from "../actions";
import { toast } from "sonner";

export function NewChapterModal({ courseId }: { courseId: string; }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isPending, startTransition] = useTransition();
    const form = useForm<ChapterSchemaType>({
        resolver: zodResolver(chapterSchema) as any,
        defaultValues: {
            name: "",
            courseId: courseId,
        },
    });
    async function onSubmit(values: ChapterSchemaType) {
        startTransition(async () => {
            const { data: result, error } = await tryCatch(createChapter(values));
            if (error) {
                toast.error("Something went wrong. Please try again or check the function 'NewChapterModal'.");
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
                <Button variant="outline" size="sm" className="gap-2">
                    <PlusIcon className="size-4" />
                    New Chapter
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-106.25">
                <DialogHeader>
                    <DialogTitle>
                        Create a new chapter
                    </DialogTitle>
                    <DialogDescription>
                        What would you like to name your chapter ?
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
                                    Create Chapter
                                </>
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}