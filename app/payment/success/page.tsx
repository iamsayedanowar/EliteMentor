"use client";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useConfetti } from "@/hooks/use-confetti";
import { ArrowRightIcon, CheckIcon } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

export default function PaymentSuccess() {
	const { triggerConfetti } = useConfetti();
	useEffect(() => {
		triggerConfetti();
	}, []);
	return (
		<div className="w-full min-h-screen flex flex-1 justify-center items-center">
			<Card className="w-96">
				<CardContent>
					<div className="w-full flex justify-center">
						<CheckIcon className="size-12 p-2 bg-green-500/20 text-green-500 rounded-xl" />
					</div>
					<div>
						<h2 className="text-xl text-center font-semibold mt-4">
							Payment Success
						</h2>
						<Link href="/dashboard" className={buttonVariants({ className: "w-full mt-4" })}>
							Dashboard
							<ArrowRightIcon className="size-4" />
						</Link>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}