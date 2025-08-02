"use client"

import { Bell, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { DateRangeFilter } from "@/components/molecules/date-range-filter"
import { StatusFilter } from "@/components/molecules/status-filter"
import { NotificationBadge } from "@/components/atoms/notification-badge"

interface DashboardHeaderProps {
  dateRange: string
  setDateRange: (range: string) => void
  statusFilter: string
  setStatusFilter: (status: string) => void
}

export function DashboardHeader({ dateRange, setDateRange, statusFilter, setStatusFilter }: DashboardHeaderProps) {
  return (
    <header className="flex h-16 items-center gap-4 border-b bg-background px-6">
      <SidebarTrigger />

      <div className="flex flex-1 items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search..." className="pl-10" />
        </div>

        <div className="flex items-center gap-2">
          <DateRangeFilter value={dateRange} onChange={setDateRange} />
          <StatusFilter value={statusFilter} onChange={setStatusFilter} />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          <NotificationBadge count={3} />
        </Button>
      </div>
    </header>
  )
}
