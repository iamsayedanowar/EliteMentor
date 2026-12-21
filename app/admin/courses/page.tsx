import { adminGetCourses } from "@/app/data/admin/admin-get-courses";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { AdminCourseCard } from "./_components/AdminCourseCard";
import { EmptyState } from "@/components/general/EmptyState";
import { Loader2Icon, PlusIcon } from "lucide-react";
import { Suspense } from "react";

export default function CoursesPage() {
	return (
		<>
			<div className="flex items-center justify-between">
				<h1 className="text-2xl font-bold">
					Your Courses
				</h1>
				<Link className={buttonVariants()} href="/admin/courses/create">
					<PlusIcon className="size-4" />
					Create Course
				</Link>
			</div>
			<div className="flex flex-1 flex-col">
				<Suspense fallback={<AdminCourseCardSkeletonLayout />}>
					<RenderCourses />
				</Suspense>
			</div>
		</>
	);
}

async function RenderCourses() {
	const data = await adminGetCourses();
	return (
		<>
			{data.length === 0 ? (
				<EmptyState title="No courses found" description="Create a new course to get started. New courses will be listed here." buttonText="Create Course" href="/admin/courses/create" />
			) : (
				<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-7">
					{data.map((course) => (
						<AdminCourseCard key={course.id} data={course} />
					))}
				</div>
			)}
		</>
	);
}

function AdminCourseCardSkeletonLayout() {
	return (
		<div className="flex flex-1 w-full items-center justify-center">
			{Array.from({ length: 1 }).map((_, index) => (
				<Loader2Icon className="animate-spin size-16" key={index} />
			))}
		</div>
	);
}

// function AdminCourseCardSkeletonLayout() {
// 	return (
// 		<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-7">
// 			{Array.from({ length: 4 }).map((_, index) => (
// 				<AdminCourseCardSkeleton key={index} />
// 			))}
// 		</div>
// 	);
// }