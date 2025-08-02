"use client"

import { Bell, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { DateRangeFilter } from "@/components/molecules/date-range-filter"
import { PaymentStatusFilter } from "@/components/molecules/payment-status-filter"
import { NotificationBadge } from "@/components/atoms/notification-badge"

interface FinancingHeaderProps {
  dateRange: string
  setDateRange: (range: string) => void
  statusFilter: string
  setStatusFilter: (status: string) => void
  searchQuery: string
  setSearchQuery: (query: string) => void
}

export function FinancingHeader({
  dateRange,
  setDateRange,
  statusFilter,
  setStatusFilter,
  searchQuery,
  setSearchQuery,
}: FinancingHeaderProps) {
  return (
    <header className="flex h-16 items-center gap-4 border-b bg-background px-6">
      <SidebarTrigger />

      <div className="flex flex-1 items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre o cédula..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <DateRangeFilter value={dateRange} onChange={setDateRange} />
          <PaymentStatusFilter value={statusFilter} onChange={setStatusFilter} />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          <NotificationBadge count={5} />
        </Button>
      </div>
    </header>
  )
}
