import Logo from "@/public/logo.svg";
import Image from "next/image";
import Link from "next/link";

const footerLinks = [
	{ name: "Home", href: "/" },
	{ name: "Courses", href: "/courses" },
	{ name: "Dashboard", href: "/dashboard" },
	{ name: "Sign In", href: "/login" },
];

export function PublicFooter() {
	return (
		<footer className="border-t border-border bg-background">
			<div className="container mx-auto px-4 md:px-6 lg:px-8 py-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
				<div className="space-y-2">
					<Link href="/" className="inline-flex items-center">
						<Image src={Logo} alt="EliteMentor" className="w-32" />
					</Link>
					<p className="text-sm text-muted-foreground">
						Structured video courses, rich lesson notes, and guided progress tracking.
					</p>
				</div>
				<nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
					{footerLinks.map((item) => (
						<Link
							key={item.name}
							href={item.href}
							className="text-sm text-muted-foreground transition-colors hover:text-foreground"
						>
							{item.name}
						</Link>
					))}
				</nav>
			</div>
		</footer>
	);
}
