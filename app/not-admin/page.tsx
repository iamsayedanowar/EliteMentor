import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeftIcon, ShieldX } from "lucide-react";
import Link from "next/link";

export default function NotAdminRoute() {
	return (
		<div className="min-h-screen flex items-center justify-center">
			<Card className="max-w-md w-full">
				<CardHeader className="text-center">
					<div className="bg-destructive/10 rounded-xl p-4 w-fit mx-auto mb-4">
						<ShieldX className="size-16 text-destructive" />
					</div>
					<CardTitle className="text-2xl">
						Access Restricted
					</CardTitle>
					<CardDescription className="max-w-xs mx-auto">
						You are not an admin, you can't create any courses or stuff like that.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<Link href="/" className={buttonVariants({
						className: "w-full flex items-center"
					})}>
						<ArrowLeftIcon className="mr-1 size-4" />
						Go Back
					</Link>
				</CardContent>
			</Card>
		</div>
	);
}