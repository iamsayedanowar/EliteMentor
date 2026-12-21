import { ChartAreaInteractive } from "@/components/sidebar/chart-area-interactive";
import { SectionCards } from "@/components/sidebar/section-cards";
import { adminGetEnrollmentStats } from "../data/admin/admin-enrollment-stats";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRightIcon, Loader2Icon } from "lucide-react";
import { adminGetRecentCourses } from "../data/admin/admin-recent-courses";
import { EmptyState } from "@/components/general/EmptyState";
import { AdminCourseCard } from "./courses/_components/AdminCourseCard";
import { Suspense } from "react";

export default async function AdminIndexPage() {
	const enrollmentData = await adminGetEnrollmentStats();
	return (
		<>
			<SectionCards />
			<ChartAreaInteractive data={enrollmentData} />
			<div className="space-y-4 mb-32">
				<div className="flex items-center justify-between">
					<h2 className="text-xl font-semibold">
						Recent Courses
					</h2>
					<Link className={buttonVariants({ variant: "outline" })} href="/admin/courses">
						View All Courses
						<ArrowRightIcon className="size-4" />
					</Link>
				</div>
				<Suspense fallback={<RenderRecentCoursesSkeletonLayout />}>
					<RenderRecentCourses />
				</Suspense>
			</div>
		</>
	);
}

async function RenderRecentCourses() {
	const data = await adminGetRecentCourses();
	if (data.length === 0) {
		return (
			<EmptyState title="No courses found" description="Create a new course to get started. New courses will be listed here." buttonText="Create Course" href="/admin/courses/create" />
		);
	}
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
			{data.map((course) => (
				<AdminCourseCard key={course.id} data={course} />
			))}
		</div>
	);
}

function RenderRecentCoursesSkeletonLayout() {
	return (
		<div className="flex flex-1 w-full items-center justify-center">
			{Array.from({ length: 1 }).map((_, index) => (
				<Loader2Icon className="animate-spin size-16" key={index} />
			))}
		</div>
	);
}

// function RenderRecentCoursesSkeletonLayout() {
// 	return (
// 		<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// 			{Array.from({ length: 2 }).map((_, index) => (
// 				<AdminCourseCardSkeleton key={index} />
// 			))}
// 		</div>
// 	);
// }