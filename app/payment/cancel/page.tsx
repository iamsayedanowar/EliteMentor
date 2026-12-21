import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeftIcon, XIcon } from "lucide-react";
import Link from "next/link";

export default function PaymentCancelled() {
	return (
		<div className="w-full min-h-screen flex flex-1 justify-center items-center">
			<Card className="w-96">
				<CardContent>
					<div className="w-full flex justify-center">
						<XIcon className="size-12 p-2 bg-red-500/20 text-red-500 rounded-xl" />
					</div>
					<div>
						<h2 className="text-xl text-center font-semibold mt-4">
							Payment Cancelled
						</h2>
						<Link href="/" className={buttonVariants({ className: "w-full mt-4" })}>
							<ArrowLeftIcon className="size-4" />
							Go Back
						</Link>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}