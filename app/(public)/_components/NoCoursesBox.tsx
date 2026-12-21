import { buttonVariants } from "@/components/ui/button";
import { ArrowLeftIcon, ArrowRightIcon, BookOpenIcon } from "lucide-react";
import Link from "next/link";

interface NoCoursesBoxProps {
	ctaHref?: string;
	ctaLabel?: string;
	direction?: "forward" | "back";
}

/** Shared empty-state card shown when no published courses are available. */
export function NoCoursesBox({
	ctaHref = "/courses",
	ctaLabel = "Go to Courses",
	direction = "forward",
}: NoCoursesBoxProps) {
	return (
		<div className="rounded-xl border border-dashed border-border bg-card/50 p-8 sm:p-12 text-center space-y-4">
			<div className="mx-auto flex size-11 items-center justify-center rounded-lg border border-border bg-muted text-foreground">
				<BookOpenIcon className="size-5" />
			</div>
			<p className="text-base font-medium text-foreground">
				No published courses are listed yet
			</p>
			<p className="text-sm text-muted-foreground max-w-md mx-auto">
				Published courses from your catalog will appear here automatically once they are live.
			</p>
			<div className="pt-2">
				<Link
					href={ctaHref}
					className={buttonVariants({ variant: "outline", className: "gap-2" })}
				>
					{direction === "back" && <ArrowLeftIcon className="size-4" />}
					{ctaLabel}
					{direction === "forward" && <ArrowRightIcon className="size-4" />}
				</Link>
			</div>
		</div>
	);
}
