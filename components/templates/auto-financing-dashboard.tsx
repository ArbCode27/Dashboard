"use client"

import { useState } from "react"
import { FinancingSidebar } from "@/components/organisms/financing-sidebar"
import { FinancingHeader } from "@/components/organisms/financing-header"
import { FinancingMetrics } from "@/components/organisms/financing-metrics"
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
      <div className="flex min-h-screen w-full bg-muted/40">
        <FinancingSidebar />
        <div className="flex flex-1 flex-col">
          <FinancingHeader
            dateRange={dateRange}
            setDateRange={setDateRange}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          <main className="flex-1 space-y-6 p-6">
            <FinancingMetrics dateRange={dateRange} />
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-6">
                <FinancingCharts dateRange={dateRange} />
                <ClientsMonitoring statusFilter={statusFilter} searchQuery={searchQuery} />
              </div>
              <div className="space-y-6">
                <VehicleInventory />
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
