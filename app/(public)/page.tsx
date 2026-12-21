import { getAllCourses, PublicCourseType } from "@/app/data/course/get-all-courses";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	ArrowRightIcon,
	BarChart3Icon,
	BookOpenCheckIcon,
	CompassIcon,
	CreditCardIcon,
	LayoutDashboardIcon,
	PlayCircleIcon,
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { HeroActions } from "./_components/HeroActions";
import { LmsPreview } from "./_components/LmsPreview";
import { NoCoursesBox } from "./_components/NoCoursesBox";
import { PublicCourseCard, PublicCourseCardSkeleton } from "./_components/PublicCourseCard";

export const dynamic = "force-dynamic";

const capabilities = [
	{
		title: "Structured Chapters",
		description:
			"Courses are organized into ordered chapters and focused lessons so you always know what comes next.",
		icon: BookOpenCheckIcon,
	},
	{
		title: "Video & Rich Notes",
		description:
			"Stream lesson videos paired with formatted notes and reference material in a single distraction-free view.",
		icon: PlayCircleIcon,
	},
	{
		title: "Progress Tracking",
		description:
			"Mark each lesson complete as you go and keep clear visibility over chapter and course completion.",
		icon: BarChart3Icon,
	},
	{
		title: "Instant Enrollment",
		description:
			"Complete checkout securely with Stripe and start learning inside your student dashboard right away.",
		icon: CreditCardIcon,
	},
];

const workflowSteps = [
	{
		step: "01",
		title: "Browse the catalog",
		description:
			"Review course level, total hours, and the full chapter-by-chapter syllabus before you enroll.",
	},
	{
		step: "02",
		title: "Enroll in one step",
		description:
			"Sign in with Google or email verification and unlock full access through Stripe checkout.",
	},
	{
		step: "03",
		title: "Learn and track progress",
		description:
			"Watch lessons in sequence, read the supporting notes, and check off completed modules.",
	},
];

export default function Home() {
	return (
		<div className="space-y-20">
			{/* Asymmetric Split Hero */}
			<section className="pt-10 pb-4 md:pt-16 lg:pt-20">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
					<div className="lg:col-span-6 space-y-6 landing-reveal">
						<Badge variant="outline" className="text-xs font-medium px-3 py-1">
							Structured learning platform
						</Badge>
						<h1 className="text-[clamp(2.25rem,1.4rem+3vw,3.75rem)] font-semibold tracking-tight leading-[1.08] text-foreground">
							Learn practical skills through structured courses
						</h1>
						<p className="max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
							Follow chaptered video lessons, read rich notes alongside every module, and track your progress from enrollment to completion.
						</p>
						<HeroActions />
						<dl className="grid grid-cols-3 gap-4 pt-6 border-t border-border max-w-lg">
							<div>
								<dt className="text-xs text-muted-foreground">Format</dt>
								<dd className="mt-1 text-sm font-medium text-foreground">
									Video &amp; notes
								</dd>
							</div>
							<div>
								<dt className="text-xs text-muted-foreground">Curriculum</dt>
								<dd className="mt-1 text-sm font-medium text-foreground">
									Chaptered lessons
								</dd>
							</div>
							<div>
								<dt className="text-xs text-muted-foreground">Pacing</dt>
								<dd className="mt-1 text-sm font-medium text-foreground">
									Self-paced tracking
								</dd>
							</div>
						</dl>
					</div>

					<div className="lg:col-span-6 landing-reveal">
						<LmsPreview />
					</div>
				</div>
			</section>

			{/* Core LMS Capabilities */}
			<section className="deferred-section pt-16 border-t border-border space-y-10">
				<div className="max-w-2xl space-y-2">
					<h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
						Built around finishing what you start
					</h2>
					<p className="text-muted-foreground">
						Every part of EliteMentor is designed to keep your syllabus clear and your momentum measurable.
					</p>
				</div>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
					{capabilities.map((item) => {
						const Icon = item.icon;
						return (
							<Card key={item.title} className="border-border bg-card">
								<CardHeader className="space-y-4">
									<div className="flex size-10 items-center justify-center rounded-lg border border-border bg-muted text-foreground">
										<Icon className="size-5" />
									</div>
									<CardTitle className="text-lg font-semibold">
										{item.title}
									</CardTitle>
								</CardHeader>
								<CardContent className="text-sm text-muted-foreground leading-relaxed">
									{item.description}
								</CardContent>
							</Card>
						);
					})}
				</div>
			</section>

			{/* Featured Published Courses */}
			<section className="deferred-section pt-16 border-t border-border space-y-8">
				<div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
					<div className="space-y-2">
						<h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
							Published courses
						</h2>
						<p className="text-muted-foreground">
							Explore structured courses currently open for enrollment.
						</p>
					</div>
					<Link
						href="/courses"
						className={buttonVariants({ variant: "outline", className: "gap-2 self-start sm:self-auto" })}
					>
						View all courses
						<ArrowRightIcon className="size-4" />
					</Link>
				</div>
				<Suspense fallback={<FeaturedCoursesSkeleton />}>
					<FeaturedCourses />
				</Suspense>
			</section>

			{/* Learning Workflow & Closing CTA */}
			<section className="deferred-section pt-16 border-t border-border space-y-12">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{workflowSteps.map((item) => (
						<div
							key={item.step}
							className="rounded-xl border border-border bg-card p-6 space-y-3"
						>
							<span className="inline-flex items-center justify-center rounded-md bg-primary px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-primary-foreground">
								{item.step}
							</span>
							<h3 className="text-lg font-semibold text-foreground">
								{item.title}
							</h3>
							<p className="text-sm text-muted-foreground leading-relaxed">
								{item.description}
							</p>
						</div>
					))}
				</div>

				<div className="rounded-xl border border-border bg-card p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
					<div className="space-y-2 max-w-xl">
						<h2 className="text-2xl font-semibold tracking-tight text-foreground">
							Ready to start your next course
						</h2>
						<p className="text-muted-foreground">
							Browse the full course catalog or open your dashboard to pick up right where you left off.
						</p>
					</div>
					<div className="flex flex-col sm:flex-row gap-3 shrink-0">
						<Link
							href="/courses"
							className={buttonVariants({ size: "lg", className: "gap-2" })}
						>
							<CompassIcon className="size-4" />
							Explore Courses
						</Link>
						<Link
							href="/dashboard"
							className={buttonVariants({ size: "lg", variant: "outline", className: "gap-2" })}
						>
							<LayoutDashboardIcon className="size-4" />
							Open Dashboard
						</Link>
					</div>
				</div>
			</section>
		</div>
	);
}

async function FeaturedCourses() {
	let courses: PublicCourseType[] = [];
	try {
		courses = await getAllCourses();
	} catch (error) {
		console.warn(
			"Failed to fetch featured courses for landing page:",
			error instanceof Error ? error.message : String(error)
		);
		courses = [];
	}

	const featured = courses.slice(0, 3);

	if (featured.length === 0) {
		return <NoCoursesBox ctaHref="/courses" ctaLabel="Go to Courses" direction="forward" />;
	}

	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{featured.map((course) => (
				<PublicCourseCard key={course.id} data={course} />
			))}
		</div>
	);
}

function FeaturedCoursesSkeleton() {
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{Array.from({ length: 3 }).map((_, index) => (
				<PublicCourseCardSkeleton key={index} />
			))}
		</div>
	);
}
