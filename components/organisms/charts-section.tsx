"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RevenueChart } from "@/components/molecules/revenue-chart"
import { UserActivityChart } from "@/components/molecules/user-activity-chart"

interface ChartsSectionProps {
  dateRange: string
}

export function ChartsSection({ dateRange }: ChartsSectionProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Revenue Overview</CardTitle>
          <CardDescription>
            Daily revenue for the last {dateRange === "7d" ? "7 days" : dateRange === "30d" ? "30 days" : "90 days"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RevenueChart dateRange={dateRange} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>User Activity</CardTitle>
          <CardDescription>Active users by hour</CardDescription>
        </CardHeader>
        <CardContent>
          <UserActivityChart />
        </CardContent>
      </Card>
    </div>
  )
}
