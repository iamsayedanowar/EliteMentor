"use client";

import * as React from "react";
import { NavMain } from "@/components/sidebar/nav-main";
import { NavUser } from "@/components/sidebar/nav-user";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { LayoutDashboardIcon, BookOpenIcon, TvMinimalPlayIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Logo from "@/public/logo.svg";
import { ThemeToggle } from "@/components/ui/themeToggle";

const data = {
	navMain: [
		{
			title: "Dashboard",
			url: "/dashboard",
			icon: (
				<LayoutDashboardIcon className="size-4" />
			),
		},
		{
			title: "Courses",
			url: "/courses",
			icon: (
				<TvMinimalPlayIcon className="size-4" />
			),
		},
	],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
	return (
		<Sidebar collapsible="offcanvas" {...props}>
			<SidebarHeader>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton className="data-[slot=sidebar-menu-button]:p-1.5!" asChild>
							<Link href="/" className="flex items-center">
								<Image src={Logo} alt="Logo" className="w-36" />
							</Link>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarHeader>
			<SidebarContent>
				<NavMain items={data.navMain} />
			</SidebarContent>
			<SidebarFooter className="flex flex-row items-center">
				<NavUser />
				<ThemeToggle />
			</SidebarFooter>
		</Sidebar>
	);
}