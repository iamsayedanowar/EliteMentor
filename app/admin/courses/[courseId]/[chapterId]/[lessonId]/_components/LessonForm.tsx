"use client";

import { AdminLessonType } from "@/app/data/admin/admin-get-lesson";
import { Uploader } from "@/components/file-uploader/uploader";
import { RichTextEditor } from "@/components/rich-text-editor/Editor";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { tryCatch } from "@/hooks/try-catch";
import { lessonSchema, LessonSchemaType } from "@/lib/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2Icon } from "lucide-react";
import Link from "next/link";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { updateLesson } from "../actions";
import { toast } from "sonner";

interface iAppProps {
    data: AdminLessonType;
    chapterId: string;
    courseId: string;
}

export function LessonForm({ chapterId, data, courseId }: iAppProps) {
    const [isPending, startTransition] = useTransition();
    const form = useForm<LessonSchemaType>({
        resolver: zodResolver(lessonSchema) as any,
        defaultValues: {
            name: data.title,
            chapterId: chapterId,
            courseId: courseId,
            description: data.description ?? undefined,
            videoKey: data.videoKey ?? undefined,
            thumbnailKey: data.thumbnailKey ?? undefined,
        },
    });
    function onSubmit(values: LessonSchemaType) {
        startTransition(async () => {
            const { data: result, error } = await tryCatch(updateLesson(values, data.id));
            if (error) {
                toast.error("Something went wrong. Please try again or check the function 'LessonForm'.");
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
        <div>
            <div className="flex items-center gap-4 mb-6">
                <Link href={`/admin/courses/${courseId}/edit`} className={buttonVariants({ variant: "outline" })}>
                    <ArrowLeft className="size-4" />
                </Link>
                <h1>
                    Create or Edit Lesson
                </h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>
                        Lesson Configuration
                    </CardTitle>
                    <CardDescription>
                        Configure the title, description, thumbnail, and video for this lesson
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <Controller control={form.control} name="name" render={({ field }) => (
                            <Field>
                                <FieldLabel>
                                    Title
                                </FieldLabel>
                                <FieldContent>
                                    <Input placeholder="Title" {...field} />
                                </FieldContent>
                            </Field>
                        )} />
                        <Controller control={form.control} name="description" render={({ field }) => (
                            <Field>
                                <FieldLabel>
                                    Description
                                </FieldLabel>
                                <FieldContent>
                                    <RichTextEditor field={field} />
                                </FieldContent>
                            </Field>
                        )} />
                        <Controller control={form.control} name="thumbnailKey" render={({ field }) => (
                            <Field>
                                <FieldLabel>
                                    Thumbnail
                                </FieldLabel>
                                <FieldContent>
                                    <Uploader onChange={field.onChange} value={field.value} fileTypeAccepted="image" />
                                </FieldContent>
                            </Field>
                        )} />
                        <Controller control={form.control} name="videoKey" render={({ field }) => (
                            <Field>
                                <FieldLabel>
                                    Video
                                </FieldLabel>
                                <FieldContent>
                                    <Uploader onChange={field.onChange} value={field.value} fileTypeAccepted="video" />
                                </FieldContent>
                            </Field>
                        )} />
                        <Button type="submit" disabled={isPending}>
                            {isPending ? (
                                <>
                                    <Loader2Icon className="animate-spin" />
                                    Updating...
                                </>
                            ) : (
                                <>
                                    Update Lesson
                                </>
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}