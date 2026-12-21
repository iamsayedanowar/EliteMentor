"use client";

import { Avatar, AvatarImage, } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, } from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar, } from "@/components/ui/sidebar";
import { useSignOut } from "@/hooks/use-singout";
import { authClient } from "@/lib/auth-client";
import { EllipsisVerticalIcon, LogOutIcon, LayoutDashboard, Home, BookOpen } from "lucide-react";
import Link from "next/link";

export function NavUser() {
	const { isMobile } = useSidebar();
	const { data: session, isPending } = authClient.useSession();
	const handleSignOut = useSignOut();
	if (isPending) {
		return null;
	}
	return (
		<SidebarMenu>
			<SidebarMenuItem>
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
							<Avatar className="h-8 w-8 rounded-lg">
								<AvatarImage src={session?.user.image ?? `https://avatar.vercel.sh/${session?.user.email[0]}`} alt={session?.user.name} />
							</Avatar>
							<div className="grid flex-1 text-left text-sm leading-tight">
								<span className="truncate font-medium">
									{session?.user.name}
								</span>
								<span className="truncate text-xs text-muted-foreground">
									{session?.user.email}
								</span>
							</div>
							<EllipsisVerticalIcon className="ml-auto size-4" />
						</SidebarMenuButton>
					</DropdownMenuTrigger>
					<DropdownMenuContent className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg" side={isMobile ? "bottom" : "right"} align="end" sideOffset={4}>
						<DropdownMenuLabel className="p-0 font-normal">
							<div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
								<Avatar className="h-8 w-8 rounded-lg">
									<AvatarImage src={session?.user.image ?? `https://avatar.vercel.sh/${session?.user.email[0]}`} alt={session?.user.name} />
								</Avatar>
								<div className="grid flex-1 text-left text-sm leading-tight">
									<span className="truncate font-medium">
										{session?.user.name}
									</span>
									<span className="truncate text-xs text-muted-foreground">
										{session?.user.email}
									</span>
								</div>
							</div>
						</DropdownMenuLabel>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem asChild>
								<Link href="/">
									<Home className="size-4" />
									Home
								</Link>
							</DropdownMenuItem>
							<DropdownMenuItem asChild>
								<Link href="/">
									<LayoutDashboard className="size-4" />
									Dashboard
								</Link>
							</DropdownMenuItem>
							<DropdownMenuItem asChild>
								<Link href="/">
									<BookOpen className="size-4" />
									Courses
								</Link>
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuItem onClick={handleSignOut} className="text-destructive">
							<LogOutIcon className="size-4" />
							Log Out
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</SidebarMenuItem>
		</SidebarMenu>
	);
}