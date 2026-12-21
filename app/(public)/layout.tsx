import { ReactNode } from "react";
import { Navbar } from "./_components/navbar";
import { PublicFooter } from "./_components/PublicFooter";

export default function LayoutPublic({ children }: { children: ReactNode; }) {
	return (
		<div className="min-h-dvh flex flex-col">
			<Navbar />
			<main className="flex-1 container mx-auto px-4 md:px-6 lg:px-8 pb-20">
				{children}
			</main>
			<PublicFooter />
		</div>
	);
}