import { buttonVariants } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import Image from "next/image";
import Logo from "@/public/logo.svg";

export default function AuthLayout({ children }: { children: ReactNode; }) {
	return (
		<div className="relative flex min-h-svh flex-col items-center justify-center p-4">
			<Link href="/" className={buttonVariants({
				variant: "outline",
				className: "absolute top-4 left-4"
			})}>
				<ArrowLeftIcon className="size-4" />
				Back
			</Link>
			<div className="flex w-full max-w-sm flex-col gap-8">
				<Link href="/" className="flex items-center self-center">
					<Image src={Logo} alt="Logo" className="w-36" />
				</Link>
				{children}
				<div className="text-balance text-center text-xs text-muted-foreground">
					By clicking continue, you agree to our {" "}
					<a href="#" className="underline">
						Terms of Service
					</a> and {" "}
					<a href="#" className="underline">
						Privacy Policy
					</a>.
				</div>
			</div>
		</div>
	);
}