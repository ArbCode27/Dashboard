"use client"

import { useState } from "react"
import { DashboardSidebar } from "@/components/organisms/dashboard-sidebar"
import { DashboardHeader } from "@/components/organisms/dashboard-header"
import { MetricsGrid } from "@/components/organisms/metrics-grid"
import { ChartsSection } from "@/components/organisms/charts-section"
import { UsersMonitoring } from "@/components/organisms/users-monitoring"
import { SidebarProvider } from "@/components/ui/sidebar"

export function DashboardTemplate() {
  const [dateRange, setDateRange] = useState("7d")
  const [statusFilter, setStatusFilter] = useState("all")

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/40">
        <DashboardSidebar />
        <div className="flex flex-1 flex-col">
          <DashboardHeader
            dateRange={dateRange}
            setDateRange={setDateRange}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
          />
          <main className="flex-1 space-y-6 p-6">
            <MetricsGrid dateRange={dateRange} />
            <div className="grid gap-6 lg:grid-cols-2">
              <ChartsSection dateRange={dateRange} />
              <UsersMonitoring statusFilter={statusFilter} />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
