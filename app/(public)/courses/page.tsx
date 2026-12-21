import { getAllCourses, PublicCourseType } from "@/app/data/course/get-all-courses";
import { NoCoursesBox } from "../_components/NoCoursesBox";
import { PublicCourseCard } from "../_components/PublicCourseCard";
import { Loader2Icon } from "lucide-react";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export default function PublicCoursesRoute() {
	return (
		<div className="">
			<div className="flex flex-col space-y-2 mb-11">
				<h1 className="text-3xl md:text-4xl font-bold mt-11">
					Explore Courses
				</h1>
				<p className="text-muted-foreground">
					Discover our wide range of courses designed to help you achieve your learning goals.
				</p>
			</div>
			<Suspense fallback={<LoadingSkeletonLayout />}>
				<RenderCourses />
			</Suspense>
		</div>
	);
}

async function RenderCourses() {
	let courses: PublicCourseType[] = [];
	try {
		courses = await getAllCourses();
	} catch (error) {
		console.warn(
			"Failed to fetch courses:",
			error instanceof Error ? error.message : String(error)
		);
		courses = [];
	}

	if (courses.length === 0) {
		return <NoCoursesBox ctaHref="/" ctaLabel="Back to Home" direction="back" />;
	}

	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{courses.map((course) => (
				<PublicCourseCard key={course.id} data={course} />
			))}
		</div>
	);
}

function LoadingSkeletonLayout() {
	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
			{Array.from({ length: 1 }).map((_, index) => (
				<Loader2Icon className="animate-spin size-16" key={index} />
			))}
		</div>
	);
}