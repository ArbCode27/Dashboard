"use client"

import { MetricCard } from "@/components/molecules/metric-card"
import { DollarSign, TrendingDown, TrendingUp, Users } from "lucide-react"

// Fake data
const getMetricsData = (dateRange: string) => {
  const baseData = {
    totalRevenue: { value: 45231.89, change: 20.1, trend: "up" as const },
    activeUsers: { value: 2350, change: 180.1, trend: "up" as const },
    avgOrderValue: { value: 89.32, change: -4.3, trend: "down" as const },
    conversionRate: { value: 3.2, change: 12.5, trend: "up" as const },
  }

  // Simulate different values based on date range
  const multiplier = dateRange === "30d" ? 1.5 : dateRange === "7d" ? 0.7 : 1

  return {
    totalRevenue: {
      ...baseData.totalRevenue,
      value: baseData.totalRevenue.value * multiplier,
    },
    activeUsers: {
      ...baseData.activeUsers,
      value: Math.round(baseData.activeUsers.value * multiplier),
    },
    avgOrderValue: baseData.avgOrderValue,
    conversionRate: baseData.conversionRate,
  }
}

interface MetricsGridProps {
  dateRange: string
}

export function MetricsGrid({ dateRange }: MetricsGridProps) {
  const metrics = getMetricsData(dateRange)

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <MetricCard
        title="Total Revenue"
        value={`$${metrics.totalRevenue.value.toLocaleString()}`}
        change={metrics.totalRevenue.change}
        trend={metrics.totalRevenue.trend}
        icon={DollarSign}
      />
      <MetricCard
        title="Active Users"
        value={metrics.activeUsers.value.toLocaleString()}
        change={metrics.activeUsers.change}
        trend={metrics.activeUsers.trend}
        icon={Users}
      />
      <MetricCard
        title="Avg. Order Value"
        value={`$${metrics.avgOrderValue.value}`}
        change={metrics.avgOrderValue.change}
        trend={metrics.avgOrderValue.trend}
        icon={TrendingUp}
      />
      <MetricCard
        title="Conversion Rate"
        value={`${metrics.conversionRate.value}%`}
        change={metrics.conversionRate.change}
        trend={metrics.conversionRate.trend}
        icon={TrendingDown}
      />
    </div>
  )
}
