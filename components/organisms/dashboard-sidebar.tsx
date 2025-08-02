"use client"

import { BarChart3, DollarSign, Home, Settings, TrendingUp, Users } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Logo } from "@/components/atoms/logo"
import { UserProfile } from "@/components/molecules/user-profile"

const menuItems = [
  { title: "Dashboard", icon: Home, url: "#", isActive: true },
  { title: "Analytics", icon: BarChart3, url: "#" },
  { title: "Users", icon: Users, url: "#" },
  { title: "Finance", icon: DollarSign, url: "#" },
  { title: "Reports", icon: TrendingUp, url: "#" },
  { title: "Settings", icon: Settings, url: "#" },
]

export function DashboardSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="border-b">
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={item.isActive}>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t">
        <UserProfile />
      </SidebarFooter>
    </Sidebar>
  )
}
