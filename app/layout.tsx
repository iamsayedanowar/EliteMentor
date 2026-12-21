import type { Metadata } from "next";
import { JetBrains_Mono, Google_Sans } from "next/font/google";
import "./globals.css";
// import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { DemoNoticeDialog } from "@/components/general/DemoNoticeDialog";

const fontSans = Google_Sans({
	subsets: ["latin"],
	variable: "--font-sans",
	weight: ["400", "500", "600", "700"],
});

const fontMono = JetBrains_Mono({
	subsets: ["latin"],
	variable: "--font-mono",
	weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
	title: "EliteMentor — Structured Courses & Guided Learning",
	description: "Master practical skills with chaptered video courses, rich lesson notes, and built-in progress tracking.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className={`h-full flex flex-col ${fontSans.variable} ${fontMono.variable} antialiased`}>
				<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
					<DemoNoticeDialog />
					{children}
					<Toaster closeButton />
				</ThemeProvider>
			</body>
		</html>
	);
}