"use client";

import Link from "next/link";
import Image from "next/image";
import Logo from "@/public/logo.svg";
import { ThemeToggle } from "@/components/ui/themeToggle";
import { authClient } from "@/lib/auth-client";
import { Button, buttonVariants } from "@/components/ui/button";
import { UserDropdown } from "./user-dropdown";
import { LogInIcon, MenuIcon } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useState } from "react";

const navigationItems = [
    { name: "Home", href: "/" },
    { name: "Courses", href: "/courses" },
    { name: "Dashboard", href: "/admin" },
];

export function Navbar() {
    const { data: session, isPending } = authClient.useSession();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-[backdrop-filter]:bg-background/60">
            <div className="container flex min-h-16 items-center justify-between mx-auto px-4 md:px-6 lg:px-8">
                <Link href="/" className="flex items-center">
                    <Image src={Logo} alt="Logo" className="w-36" />
                </Link>

                {/* Mobile Menu */}
                <div className="flex items-center md:hidden gap-2">
                    <ThemeToggle />
                    {isPending ? null : session ? (
                        <UserDropdown email={session?.user.email} image={session?.user.image ?? `https://avatar.vercel.sh/${session?.user.email[0]}`} name={session?.user.name} />
                    ) : (
                        <Link href="/login" className={buttonVariants({ variant: "outline", size: "icon" })}>
                            <LogInIcon className="size-4" />
                        </Link>
                    )}
                    {/* <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <MenuIcon className="size-5" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                            <div className="flex flex-col gap-6 pt-10">
                                {navigationItems.map((item) => (
                                    <Link 
                                        key={item.name} 
                                        href={item.href} 
                                        onClick={() => setIsOpen(false)}
                                        className="text-lg font-medium transition-colors hover:text-primary"
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        </SheetContent>
                    </Sheet> */}
                </div>
                {/* Desktop Menu */}
                <nav className="hidden md:flex md:flex-1 md:items-center md:justify-between">
                    <div className="flex items-center gap-6 ml-8">
                        {navigationItems.map((item) => (
                            <Link key={item.name} href={item.href} className="text-sm font-medium transition-colors hover:text-primary">
                                {item.name}
                            </Link>
                        ))}
                    </div>
                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        {isPending ? null : session ? (
                            <UserDropdown email={session?.user.email} image={session?.user.image ?? `https://avatar.vercel.sh/${session?.user.email[0]}`} name={session?.user.name} />
                        ) : (
                            <>
                                <Link href="/login" className={buttonVariants()}>
                                    <LogInIcon className="size-4" />
                                    Sign In
                                </Link>
                            </>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    );
}