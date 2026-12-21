"use client";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { CheckCircle2Icon, CheckIcon, PlayIcon } from "lucide-react";
import { useState } from "react";

interface PreviewLesson {
	id: string;
	number: string;
	chapter: string;
	title: string;
	duration: string;
	summary: string;
}

const PREVIEW_LESSONS: PreviewLesson[] = [
	{
		id: "lesson-1",
		number: "01",
		chapter: "Chapter 1 · Foundations",
		title: "Course Structure & Learning Path",
		duration: "12:40",
		summary: "How modules, video lessons, and checkpoints fit together inside EliteMentor.",
	},
	{
		id: "lesson-2",
		number: "02",
		chapter: "Chapter 1 · Foundations",
		title: "Building Production Workflows",
		duration: "18:15",
		summary: "Step-by-step walkthrough with structured notes alongside the video player.",
	},
	{
		id: "lesson-3",
		number: "03",
		chapter: "Chapter 2 · Delivery",
		title: "Testing, Review & Completion",
		duration: "15:05",
		summary: "Verify outcomes and mark each lesson complete as you move through the syllabus.",
	},
];

export function LmsPreview() {
	const [activeId, setActiveId] = useState<string>("lesson-2");
	const [completedIds, setCompletedIds] = useState<string[]>(["lesson-1"]);

	const activeLesson =
		PREVIEW_LESSONS.find((lesson) => lesson.id === activeId) ?? PREVIEW_LESSONS[0];
	const isCurrentCompleted = completedIds.includes(activeLesson.id);
	const completionPercent = Math.round(
		(completedIds.length / PREVIEW_LESSONS.length) * 100
	);

	function toggleLessonComplete(lessonId: string) {
		setCompletedIds((prev) =>
			prev.includes(lessonId)
				? prev.filter((id) => id !== lessonId)
				: [...prev, lessonId]
		);
	}

	return (
		<section
			className="rounded-xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden"
			aria-label="Interactive EliteMentor workspace preview"
		>
			{/* Top workspace bar */}
			<div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-5">
				<div className="flex items-center gap-3 min-w-0">
					<div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
						<PlayIcon className="size-4" />
					</div>
					<div className="min-w-0">
						<p className="truncate text-sm font-medium">
							Applied Product Engineering
						</p>
						<p className="truncate text-xs text-muted-foreground">
							Interactive curriculum preview
						</p>
					</div>
				</div>
				<div className="shrink-0 text-right font-mono text-xs tabular-nums text-muted-foreground">
					{completedIds.length}/{PREVIEW_LESSONS.length} lessons
				</div>
			</div>

			{/* Progress strip */}
			<div className="border-b border-border bg-muted/30 px-4 py-2.5 sm:px-5">
				<div className="flex items-center justify-between gap-4 mb-1.5 text-xs">
					<span className="text-muted-foreground">Course progress</span>
					<span className="font-mono font-medium tabular-nums text-foreground">
						{completionPercent}% complete
					</span>
				</div>
				<Progress
					value={completionPercent}
					className="h-1.5"
					aria-label="Course completion progress"
				/>
			</div>

			{/* Video player + Lesson syllabus */}
			<div className="p-4 sm:p-5 space-y-4">
				<div className="relative aspect-video rounded-lg border border-border bg-background/80 p-4 sm:p-5 flex flex-col justify-between">
					<div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
						<span className="truncate">{activeLesson.chapter}</span>
						<span className="font-mono tabular-nums shrink-0">
							{activeLesson.duration}
						</span>
					</div>

					<div className="my-auto flex flex-col items-start gap-2.5 py-2">
						<span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-xs tabular-nums text-muted-foreground">
							Lesson {activeLesson.number}
						</span>
						<p className="text-base sm:text-lg font-semibold leading-snug text-foreground">
							{activeLesson.title}
						</p>
						<p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 max-w-md">
							{activeLesson.summary}
						</p>
					</div>

					<div className="flex items-center justify-between gap-3 pt-2 border-t border-border/70">
						<span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
							<span className="size-2 rounded-full bg-primary" aria-hidden="true" />
							HD stream + notes
						</span>
						<Button
							type="button"
							size="sm"
							variant={isCurrentCompleted ? "secondary" : "outline"}
							onClick={() => toggleLessonComplete(activeLesson.id)}
							className="h-8 gap-1.5 text-xs"
						>
							<CheckCircle2Icon className={cn("size-3.5", isCurrentCompleted && "text-foreground")} />
							{isCurrentCompleted ? "Completed" : "Mark complete"}
						</Button>
					</div>
				</div>

				{/* Chapter syllabus list */}
				<ul className="space-y-2" aria-label="Sample syllabus lessons">
					{PREVIEW_LESSONS.map((lesson) => {
						const isActive = lesson.id === activeLesson.id;
						const isDone = completedIds.includes(lesson.id);

						return (
							<li key={lesson.id}>
								<button
									type="button"
									onClick={() => setActiveId(lesson.id)}
									aria-current={isActive ? "step" : undefined}
									className={cn(
										"w-full flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
										isActive
											? "border-primary/40 bg-primary/10 text-foreground"
											: "border-border bg-background/50 hover:bg-muted/60 text-foreground"
									)}
								>
									<div className="flex items-center gap-3 min-w-0">
										<span
											className={cn(
												"flex size-6 shrink-0 items-center justify-center rounded-md border text-xs font-mono tabular-nums",
												isDone
													? "border-primary bg-primary text-primary-foreground"
													: isActive
														? "border-primary bg-primary/20 text-foreground font-semibold"
														: "border-border text-muted-foreground bg-muted/40"
											)}
										>
											{isDone ? (
												<CheckIcon className="size-3.5" />
											) : (
												lesson.number
											)}
										</span>
										<span className="truncate text-sm font-medium">
											{lesson.title}
										</span>
									</div>
									<span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
										{lesson.duration}
									</span>
								</button>
							</li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
