"use client"

import { Bell, Search, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { DateRangeFilter } from "@/components/molecules/date-range-filter"
import { PaymentStatusFilter } from "@/components/molecules/payment-status-filter"
import { NotificationBadge } from "@/components/atoms/notification-badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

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
    <header className="flex h-14 sm:h-16 items-center gap-2 border-b bg-background px-2 sm:px-4 lg:px-6 overflow-x-hidden">
      <SidebarTrigger className="shrink-0" />

      <div className="flex flex-1 items-center gap-2 min-w-0">
        <div className="relative flex-1 min-w-0 max-w-xs sm:max-w-md">
          <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar..."
            className="pl-8 text-sm h-9 w-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <DateRangeFilter value={dateRange} onChange={setDateRange} />
          <PaymentStatusFilter value={statusFilter} onChange={setStatusFilter} />
        </div>

        {/* Mobile filters dropdown */}
        <div className="sm:hidden shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 w-9 p-0 bg-transparent">
                <Filter className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <div className="p-3 space-y-3">
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1 block">Período</label>
                  <DateRangeFilter value={dateRange} onChange={setDateRange} />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1 block">Status</label>
                  <PaymentStatusFilter value={statusFilter} onChange={setStatusFilter} />
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="flex items-center shrink-0">
        <Button variant="ghost" size="icon" className="relative h-9 w-9">
          <Bell className="h-4 w-4" />
          <NotificationBadge count={5} />
        </Button>
      </div>
    </header>
  )
}
