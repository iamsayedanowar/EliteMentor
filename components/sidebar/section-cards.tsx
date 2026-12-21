import { adminDashboardStats } from "@/app/data/admin/admin-dashboard-stats";
import {
	Card,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { BadgeIndianRupeeIcon, BookOpenTextIcon, TvMinimalPlayIcon, UsersIcon } from "lucide-react";

export async function SectionCards() {
	const { totalCourses, totalCustomers, totalLessons, totalSignups } = await adminDashboardStats();
	return (
		<div className="grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
			<Card className="@container/card">
				<CardHeader>
					<CardDescription>
						Total Users
					</CardDescription>
					<div className="flex flex-row items-center justify-between skew-y-0 mt-4">
						<CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
							{totalSignups}
						</CardTitle>
						<UsersIcon className="size-6 text-muted-foreground" />
					</div>
				</CardHeader>
				<CardFooter className="flex-col items-start gap-1.5 text-sm">
					<p className="text-muted-foreground">
						adklhsakldhkasdhkladhslk
					</p>
				</CardFooter>
			</Card>
			<Card className="@container/card">
				<CardHeader>
					<CardDescription>
						Enrolled Users
					</CardDescription>
					<div className="flex flex-row items-center justify-between skew-y-0 mt-4">
						<CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
							{totalCustomers}
						</CardTitle>
						<BadgeIndianRupeeIcon className="size-6 text-muted-foreground" />
					</div>
				</CardHeader>
				<CardFooter className="flex-col items-start gap-1.5 text-sm">
					<p className="text-muted-foreground">
						adklhsakldhkasdhkladhslk
					</p>
				</CardFooter>
			</Card>
			<Card className="@container/card">
				<CardHeader>
					<CardDescription>
						Total Courses
					</CardDescription>
					<div className="flex flex-row items-center justify-between skew-y-0 mt-4">
						<CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
							{totalCourses}
						</CardTitle>
						<TvMinimalPlayIcon className="size-6 text-muted-foreground" />
					</div>
				</CardHeader>
				<CardFooter className="flex-col items-start gap-1.5 text-sm">
					<p className="text-muted-foreground">
						adklhsakldhkasdhkladhslk
					</p>
				</CardFooter>
			</Card>
			<Card className="@container/card">
				<CardHeader>
					<CardDescription>
						Total Lessons
					</CardDescription>
					<div className="flex flex-row items-center justify-between skew-y-0 mt-4">
						<CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
							{totalLessons}
						</CardTitle>
						<BookOpenTextIcon className="size-6 text-muted-foreground" />
					</div>
				</CardHeader>
				<CardFooter className="flex-col items-start gap-1.5 text-sm">
					<p className="text-muted-foreground">
						adklhsakldhkasdhkladhslk
					</p>
				</CardFooter>
			</Card>
		</div>
	);
}