"use client"

import { useState } from "react"
import { FinancingSidebar } from "@/components/organisms/financing-sidebar"
import { FinancingHeader } from "@/components/organisms/financing-header"
import { FinancingMetricsCarousel } from "@/components/organisms/financing-metrics-carousel"
import { FinancingCharts } from "@/components/organisms/financing-charts"
import { ClientsMonitoring } from "@/components/organisms/clients-monitoring"
import { VehicleInventory } from "@/components/organisms/vehicle-inventory"
import { SidebarProvider } from "@/components/ui/sidebar"

export function AutoFinancingDashboard() {
  const [dateRange, setDateRange] = useState("30d")
  const [statusFilter, setStatusFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/40 overflow-x-hidden">
        <FinancingSidebar />
        <div className="flex flex-1 flex-col min-w-0">
          <FinancingHeader
            dateRange={dateRange}
            setDateRange={setDateRange}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          <main className="flex-1 space-y-4 p-2 sm:p-4 lg:p-6 overflow-x-hidden">
            <FinancingMetricsCarousel dateRange={dateRange} />
            <div className="grid gap-4 lg:gap-6 xl:grid-cols-4">
              <div className="xl:col-span-3 space-y-4 lg:space-y-6 min-w-0">
                <FinancingCharts dateRange={dateRange} />
                <ClientsMonitoring statusFilter={statusFilter} searchQuery={searchQuery} />
              </div>
              <div className="xl:col-span-1 min-w-0">
                <VehicleInventory />
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
