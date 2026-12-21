"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { tryCatch } from "@/hooks/try-catch";
import Link from "next/link";
import { useTransition } from "react";
import { deleteCourse } from "./actions";
import { toast } from "sonner";
import { useParams, useRouter } from "next/navigation";
import { Loader2Icon, Trash2Icon } from "lucide-react";

export default function DeleteCourseRoute() {
	const [isPending, startTransition] = useTransition();
	const { courseId } = useParams<{ courseId: string; }>();
	const router = useRouter();
	function onSubmit() {
		startTransition(async () => {
			const { data: result, error } = await tryCatch(deleteCourse(courseId));
			if (error) {
				toast.error("Something went wrong. Please try again or check the function 'DeleteCourseRoute'.");
				return;
			}
			if (result.status === "success") {
				toast.success(result.message);
				router.push("/admin/courses");
			} else if (result.status === "error") {
				toast.error(result.message);
			}
		});
	}
	return (
		<div className="max-w-xl mx-auto w-full">
			<Card className="mt-40">
				<CardHeader>
					<CardTitle>
						Are you sure you want to delete this course ?
					</CardTitle>
					<CardDescription>
						This action cannot be undone. This will permanently delete this course.
					</CardDescription>
				</CardHeader>
				<CardContent className="flex items-center justify-end gap-2">
					<Link href={"/admin/courses"} className={buttonVariants({ variant: "outline" })}>
						Cancel
					</Link>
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
				</CardContent>
			</Card>
		</div>
	);
}