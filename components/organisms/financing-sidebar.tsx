"use client"

import { Car, CreditCard, DollarSign, FileText, Home, Settings, TrendingUp, Users } from "lucide-react"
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
import { CompanyLogo } from "@/components/atoms/company-logo"
import { UserProfile } from "@/components/molecules/user-profile"

const menuItems = [
  { title: "Dashboard", icon: Home, url: "#", isActive: true },
  { title: "Clientes", icon: Users, url: "#" },
  { title: "Vehículos", icon: Car, url: "#" },
  { title: "Financiamiento", icon: CreditCard, url: "#" },
  { title: "Pagos", icon: DollarSign, url: "#" },
  { title: "Reportes", icon: FileText, url: "#" },
  { title: "Analytics", icon: TrendingUp, url: "#" },
  { title: "Configuración", icon: Settings, url: "#" },
]

export function FinancingSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="border-b">
        <CompanyLogo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navegación</SidebarGroupLabel>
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
