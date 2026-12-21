"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig, } from "@/components/ui/chart";
import React from "react";

export const description = "An interactive area chart";

const chartData = [
	{ date: "2024-04-01", enrollments: 20 },
	{ date: "2025-04-01", enrollments: 2 },
	{ date: "2025-06-20", enrollments: 56 },
	{ date: "2026-01-21", enrollments: 90 },
	{ date: "2026-01-01", enrollments: 80 },
	{ date: "2024-09-29", enrollments: 47 },
];

const chartConfig = {
	enrollments: {
		label: "Enrollments",
		color: "var(--chart-1)",
	},
} satisfies ChartConfig;

interface ChartAreaInteractiveProps {
	data: { date: string; enrollments: number; }[];
}

export function ChartAreaInteractive({ data }: ChartAreaInteractiveProps) {
	const totalEnrollmentsNumber = React.useMemo(() => data.reduce((acc, curr) => acc + curr.enrollments, 0), [data]);
	return (
		<Card className="h-full">
			<CardHeader>
				<CardTitle>
					Visitors
				</CardTitle>
				<CardDescription>
					Showing total users {totalEnrollmentsNumber}
				</CardDescription>
			</CardHeader>
			<CardContent className="h-full">
				<ChartContainer config={chartConfig} className="aspect-auto w-full h-96">
					<BarChart data={data} margin={{ left: 0, right: 0 }} className="h-full">
						<CartesianGrid vertical={false} />
						<XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} interval={"preserveStartEnd"} tickFormatter={(value) => {
							const date = new Date(value);
							return date.toLocaleDateString("en-IN", {
								month: "short",
								day: "numeric",
							});
						}} />
						<ChartTooltip content={
							<ChartTooltipContent className="w-36" labelFormatter={(value) => {
								const date = new Date(value);
								return date.toLocaleDateString("en-IN", {
									month: "short",
									day: "numeric",
								});
							}} />
						} />
						<Bar dataKey={"enrollments"} fill="var(--color-primary)" />
					</BarChart>
				</ChartContainer>
			</CardContent>
		</Card>
	);
}