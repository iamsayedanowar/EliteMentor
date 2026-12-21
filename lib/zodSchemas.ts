import z from "zod";

export const courseLevels = ["Beginner", "Intermediate", "Advanced"] as const;

export const courseStatus = ["Draft", "Published", "Archive"] as const;

export const courseCategories = [
    "Development",
    "Business",
    "Finance",
    "It & Software",
    "Office productivity",
    "Personal Development",
    "Design",
] as const;

export const courseSchema = z.object({
    title: z.string().min(3, { message: "sadkjdahsjhd" }).max(100, { message: "akhsjdjkhsdkjah" }),
    description: z.string().min(3),
    fileKey: z.string().min(1),
    price: z.coerce.number().min(1),
    duration: z.coerce.number().min(1).max(500),
    level: z.enum(courseLevels),
    category: z.enum(courseCategories),
    smallDescription: z.string().min(3).max(200),
    slug: z.string().min(3),
    status: z.enum(courseStatus),
});

export const chapterSchema = z.object({
    name: z.string().min(3, { message: "Name must be at least 3 characters long" }),
    courseId: z.string().uuid({ message: "Invalid course id" }),
});

export const lessonSchema = z.object({
    name: z
        .string()
        .min(3, { message: "Name must be at least 3 characters long" }),
    courseId: z.string().uuid({ message: "Invalid course id" }),
    chapterId: z.string().uuid({ message: "Invalid chapter id" }),
    description: z
        .string()
        .min(3, { message: "Description must be at least 3 characters long" })
        .optional(),
    thumbnailKey: z.string().optional(),
    videoKey: z.string().optional(),
});

export type CourseSchemaType = z.infer<typeof courseSchema>;
export type ChapterSchemaType = z.infer<typeof chapterSchema>;
export type LessonSchemaType = z.infer<typeof lessonSchema>;