"use client";

import { Button } from "@/components/ui/button";
import { courseCategories, courseLevels, courseSchema, CourseSchemaType, courseStatus } from "@/lib/zodSchemas";
import { Loader2Icon, SparkleIcon } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { Field, FieldLabel, FieldContent } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import slugify from "slugify";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RichTextEditor } from "@/components/rich-text-editor/Editor";
import { Uploader } from "@/components/file-uploader/uploader";
import { useTransition } from "react";
import { tryCatch } from "@/hooks/try-catch";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { editCourse } from "../actions";
import { AdminCourseType } from "@/app/data/admin/admin-get-course";

interface iAppProps {
    data: AdminCourseType;
}

export function EditCourseForm({ data }: iAppProps) {
    const [isPending, startTransition] = useTransition();
    const router = useRouter();
    const form = useForm<CourseSchemaType>({
        resolver: zodResolver(courseSchema) as any,
        defaultValues: {
            title: data.title,
            description: data.description,
            fileKey: data.fileKey,
            price: data.price,
            duration: data.duration,
            level: data.level,
            category: data.category as CourseSchemaType['category'],
            status: data.status,
            slug: data.slug,
            smallDescription: data.smallDescription,
        },
    });
    function onSubmit(values: CourseSchemaType) {
        startTransition(async () => {
            const { data: result, error } = await tryCatch(editCourse(values, data.id));
            if (error) {
                toast.error("Something went wrong. Please try again or check the function 'EditCourseForm'.");
                return;
            }
            if (result.status === "success") {
                toast.success(result.message);
                form.reset();
                router.push("/admin/courses");
            } else if (result.status === "error") {
                toast.error(result.message);
            }
        });
    }
    return (
        <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
            <Controller
                control={form.control}
                name="title"
                render={({ field }) => (
                    <Field>
                        <FieldLabel>
                            Title
                        </FieldLabel>
                        <FieldContent>
                            <Input placeholder="Title" {...field} />
                        </FieldContent>
                    </Field>
                )}
            />
            <div className="flex gap-4 items-end">
                <Controller
                    control={form.control}
                    name="slug"
                    render={({ field }) => (
                        <Field>
                            <FieldLabel>
                                Slug
                            </FieldLabel>
                            <FieldContent>
                                <Input placeholder="Slug" {...field} />
                            </FieldContent>
                        </Field>
                    )}
                />
                <Button type="button" onClick={() => {
                    const titleValue = form.getValues("title");
                    const slug = slugify(titleValue);
                    form.setValue("slug", slug, { shouldValidate: true });
                }}>
                    <SparkleIcon className="mr-1" size={16} />
                    Generate
                </Button>
            </div>
            <Controller
                control={form.control}
                name="smallDescription"
                render={({ field }) => (
                    <Field>
                        <FieldLabel>
                            Small Description
                        </FieldLabel>
                        <FieldContent>
                            <Textarea placeholder="Small Description" className="min-h-30" {...field} />
                        </FieldContent>
                    </Field>
                )}
            />
            <Controller
                control={form.control}
                name="description"
                render={({ field }) => (
                    <Field>
                        <FieldLabel>
                            Description
                        </FieldLabel>
                        <FieldContent>
                            <RichTextEditor field={field} />
                        </FieldContent>
                    </Field>
                )}
            />
            <Controller
                control={form.control}
                name="fileKey"
                render={({ field }) => (
                    <Field>
                        <FieldLabel>
                            Thumbnail
                        </FieldLabel>
                        <FieldContent>
                            <Uploader onChange={field.onChange} value={field.value} fileTypeAccepted="image" />
                        </FieldContent>
                    </Field>
                )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Controller
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                        <Field>
                            <FieldLabel>
                                Category
                            </FieldLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FieldContent>
                                    <SelectTrigger className="w-full">
                                        <SelectValue />
                                    </SelectTrigger>
                                </FieldContent>
                                <SelectContent>
                                    {courseCategories.map((category) => (
                                        <SelectItem key={category} value={category}>
                                            {category}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Field>
                    )}
                />
                <Controller
                    control={form.control}
                    name="level"
                    render={({ field }) => (
                        <Field>
                            <FieldLabel>
                                Level
                            </FieldLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FieldContent>
                                    <SelectTrigger className="w-full">
                                        <SelectValue />
                                    </SelectTrigger>
                                </FieldContent>
                                <SelectContent>
                                    {courseLevels.map((category) => (
                                        <SelectItem key={category} value={category}>
                                            {category}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Field>
                    )}
                />
                <Controller
                    control={form.control}
                    name="duration"
                    render={({ field }) => (
                        <Field>
                            <FieldLabel>
                                Duration {"("}Hours{")"}
                            </FieldLabel>
                            <FieldContent>
                                <Input type="number" {...field} />
                            </FieldContent>
                        </Field>
                    )}
                />
                <Controller
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                        <Field>
                            <FieldLabel>
                                Price {"("}₹{")"}
                            </FieldLabel>
                            <FieldContent>
                                <Input type="number" {...field} />
                            </FieldContent>
                        </Field>
                    )}
                />
            </div>
            <Controller
                control={form.control}
                name="status"
                render={({ field }) => (
                    <Field>
                        <FieldLabel>
                            Status
                        </FieldLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FieldContent>
                                <SelectTrigger className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                            </FieldContent>
                            <SelectContent>
                                {courseStatus.map((category) => (
                                    <SelectItem key={category} value={category}>
                                        {category}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                )}
            />
            <Button type="submit" disabled={isPending}>
                {isPending ? (
                    <>
                        <Loader2Icon className="animate-spin" />
                        Updating...
                    </>
                ) : (
                    <>
                        Update Course
                    </>
                )}
            </Button>
        </form>
    );
}