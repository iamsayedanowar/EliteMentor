"use client";

import { buttonVariants } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { CompassIcon, LayoutDashboardIcon, LogInIcon } from "lucide-react";
import Link from "next/link";

export function HeroActions() {
	const { data: session, isPending } = authClient.useSession();

	return (
		<div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
			<Link
				href="/courses"
				className={buttonVariants({ size: "lg", className: "gap-2" })}
			>
				<CompassIcon className="size-4" />
				Explore Courses
			</Link>
			{isPending ? (
				<span
					aria-hidden="true"
					className="inline-flex h-10 w-full sm:w-36 rounded-md border border-border/70 bg-muted/40"
				/>
			) : session ? (
				<Link
					href="/dashboard"
					className={cn(
						buttonVariants({ size: "lg", variant: "outline" }),
						"gap-2"
					)}
				>
					<LayoutDashboardIcon className="size-4" />
					Go to Dashboard
				</Link>
			) : (
				<Link
					href="/login"
					className={cn(
						buttonVariants({ size: "lg", variant: "outline" }),
						"gap-2"
					)}
				>
					<LogInIcon className="size-4" />
					Sign In
				</Link>
			)}
		</div>
	);
}
