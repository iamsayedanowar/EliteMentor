import { getIndividualCourse } from "@/app/data/course/get-courses";
import { RenderDescription } from "@/components/rich-text-editor/RenderDescription";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import { useConstructUrl } from "@/hooks/use-construct-url";
import { ArrowRightIcon, BadgePercentIcon, BookOpenIcon, ChartColumnBigIcon, CheckIcon, ChevronDownIcon, ClockIcon, PlayIcon, ReceiptIndianRupeeIcon, SwatchBookIcon } from "lucide-react";
import Image from "next/image";
import mentor from "@/public/dp-v5.png";
import { checkIfCourseBought } from "@/app/data/user/user-is-enrolled";
import Link from "next/link";
import { EnrollmentButton } from "./_components/EnrollmentButton";
import { buttonVariants } from "@/components/ui/button";

type Params = Promise<{ slug: string; }>;

export default async function SlugPage({ params }: { params: Params; }) {
	const { slug } = await params;
	const course = await getIndividualCourse(slug);
	const thumbnailUrl = useConstructUrl(course.fileKey);
	const isEnrolled = await checkIfCourseBought(course.id);
	return (
		<div className="grid grid-cols-1 gap-8 lg:grid-cols-3 mt-5">
			<div className="order-1 lg:col-span-2">
				<div className="relative aspect-video w-full overflow-hidden rounded-xl shadow-lg">
					<Image src={thumbnailUrl} fill className="object-cover" priority alt="" />
				</div>
				<div className="mt-8 space-y-6">
					<div className="space-y-4">
						<h1 className="text-4xl font-bold tracking-tight">
							{course.title}
						</h1>
						<p className="text-lg text-muted-foreground leading-relaxed line-clamp-2">
							{course.smallDescription}
						</p>
					</div>
					<div className="flex flex-wrap gap-3">
						<Badge className="flex items-center gap-2 px-4 py-4 text-sm">
							<ChartColumnBigIcon className="size-4" />
							<span>{course.level}</span>
						</Badge>
						<Badge className="flex items-center gap-2 px-4 py-4 text-sm">
							<SwatchBookIcon className="size-4" />
							<span>{course.category}</span>
						</Badge>
						<Badge className="flex items-center gap-2 px-4 py-4 text-sm">
							<ClockIcon className="size-4" />
							<span>{course.duration} hours</span>
						</Badge>
					</div>
					<Separator className="my-8" />
					<div className="space-y-6">
						<h2 className="text-3xl font-semibold tracking-tight">
							Course Description
						</h2>
						<RenderDescription json={JSON.parse(course.description)} />
					</div>
				</div>
				<div className="mt-12 space-y-6">
					<div className="flex items-center justify-between">
						<h2 className="text-3xl font-semibold tracking-tight">
							Course Content
						</h2>
						<div>
							{course.chapter.length} chapters |{" "}
							{course.chapter.reduce(
								(total, chapter) => total + chapter.lessons.length,
								0
							) || 0}{" "}
							Lessons
						</div>
					</div>
					<div className="space-y-4">
						{course.chapter.map((chapter, index) => (
							<Collapsible key={chapter.id} defaultOpen={index === 0}>
								<Card className="p-0 overflow-hidden border-2 transition-all duration-200 hover:shadow-md gap-0">
									<CollapsibleTrigger>
										<div>
											<CardContent className="p-6 hover:bg-muted/50 transition-colors">
												<div className="flex items-center justify-between">
													<div className="flex items-center gap-4">
														<p className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
															{index + 1}
														</p>
														<div>
															<h3 className="text-xl font-semibold text-left">
																{chapter.title}
															</h3>
															<p className="text-sm text-muted-foreground mt-1 text-left">
																{chapter.lessons.length} lesson
																{chapter.lessons.length !== 1 ? "s" : ""}
															</p>
														</div>
													</div>
													<div className="flex items-center gap-3">
														<Badge variant="secondary" className="text-xs">
															{chapter.lessons.length} lesson
															{chapter.lessons.length !== 1 ? "s" : ""}
														</Badge>
														<ChevronDownIcon className="size-4 text-muted-foreground" />
													</div>
												</div>
											</CardContent>
										</div>
									</CollapsibleTrigger>
									<CollapsibleContent>
										<div className="border-t bg-muted/20">
											<div className="p-6 pt-4 space-y-4">
												{chapter.lessons.map((lesson, lessonIndex) => (
													<div key={lesson.id} className="flex items-center gap-4 rounded-lg p-4 hover:bg-accent transition-colors group">
														<div className="flex size-8 items-center justify-center rounded-full bg-background border-2 border-muted">
															<PlayIcon className="size-4 text-primary group-hover:text-primary transition-colors" />
														</div>
														<div className="flex-1">
															<p className="font-medium text-sm">
																{lesson.title}
															</p>
															<p className="text-xs text-muted-foreground mt-1">
																Lesson {lessonIndex + 1}
															</p>
														</div>
													</div>
												))}
											</div>
										</div>
									</CollapsibleContent>
								</Card>
							</Collapsible>
						))}
					</div>
				</div>
			</div>
			<div className="order-2 lg:col-span1">
				<div className="sticky top-20">
					<Card className="py-0">
						<CardContent className="p-6">
							<div className="flex items-center justify-between mb-6">
								<span className="text-lg font-medium flex items-center gap-2">
									<ReceiptIndianRupeeIcon />
									Price:
								</span>
								<span className="text-2xl font-bold text-primary">
									{new Intl.NumberFormat("en-IN", {
										style: "currency",
										currency: "INR",
									}).format(course.price)}
								</span>
							</div>
							<div className="mb-6 space-y-4 rounded-lg bg-muted p-4">
								{/* <h4 className="font-medium">
									What you will get:
								</h4> */}
								<div className="grid grid-cols-2 gap-4">
									<div className="flex items-center gap-4">
										<div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
											<SwatchBookIcon className="size-4" />
										</div>
										<div>
											<p className="text-sm font-medium">
												Category
											</p>
											<p className="text-sm text-muted-foreground">
												{course.category}
											</p>
										</div>
									</div>
									<div className="flex items-center gap-4">
										<div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
											<ChartColumnBigIcon className="size-4" />
										</div>
										<div>
											<p className="text-sm font-medium">
												Level
											</p>
											<p className="text-sm text-muted-foreground">
												{course.level}
											</p>
										</div>
									</div>
									<div className="flex items-center gap-4">
										<div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
											<ClockIcon className="size-4" />
										</div>
										<div>
											<p className="text-sm font-medium">
												Duration
											</p>
											<p className="text-sm text-muted-foreground">
												{course.duration} hours
											</p>
										</div>
									</div>
									<div className="flex items-center gap-4">
										<div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
											<BookOpenIcon className="size-4" />
										</div>
										<div>
											<p className="text-sm font-medium">
												Chapters
											</p>
											<p className="text-sm text-muted-foreground">
												{course.chapter.length} chapters
											</p>
										</div>
									</div>
								</div>
							</div>
							<div className="mb-6 space-y-4 rounded-lg bg-muted p-4">
								<h4 className="font-medium">
									This course includes
								</h4>
								<ul className="space-y-3">
									<li className="flex items-center gap-4 text-sm">
										<div className="rounded-full p-1 bg-green-500/10 text-green-500">
											<CheckIcon className="size-3" />
										</div>
										<span>
											Lifetime Access of the Course
										</span>
									</li>
									<li className="flex items-center gap-4 text-sm">
										<div className="rounded-full p-1 bg-green-500/10 text-green-500">
											<CheckIcon className="size-3" />
										</div>
										<span>
											Access on mobile, tablet, and desktop
										</span>
									</li>
									<li className="flex items-center gap-4 text-sm">
										<div className="rounded-full p-1 bg-green-500/10 text-green-500">
											<CheckIcon className="size-3" />
										</div>
										<span>
											{course.duration} hours on-demand video
										</span>
									</li>
								</ul>
							</div>
							<div className="mb-6 space-y-4 rounded-lg bg-muted p-4">
								<h4 className="font-medium">
									A course by
								</h4>
								<div className="flex flex-col gap-4">
									<div className="flex items-center gap-4">
										<Image src={mentor} width={40} height={40} alt="" className="rounded-full" />
										<div>
											<p className="text-sm font-medium">
												EliteMentor
											</p>
											<p className="text-sm text-muted-foreground">
												M. Sc. {"("}Physics{")"}
											</p>
										</div>
									</div>
								</div>
							</div>
							{isEnrolled ? (
								<Link href="/dashboard" className={buttonVariants({ className: "w-full" })}>
									Go to course
									<ArrowRightIcon className="size-4" />
								</Link>
							) : (
								<EnrollmentButton courseId={course.id} />
							)}
							<p className="mt-4 text-center text-xs text-muted-foreground flex items-center justify-center gap-2">
								<BadgePercentIcon className="size-4" />
								30-day money-back guarantee
							</p>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}