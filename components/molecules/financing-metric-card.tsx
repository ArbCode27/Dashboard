"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendIndicator } from "@/components/atoms/trend-indicator"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface FinancingMetricCardProps {
  title: string
  value: number
  change: number
  trend: "up" | "down"
  format: "currency" | "number" | "percentage"
  icon: LucideIcon
  className?: string
}

export function FinancingMetricCard({
  title,
  value,
  change,
  trend,
  format,
  icon: Icon,
  className,
}: FinancingMetricCardProps) {
  const formatValue = (val: number, fmt: string) => {
    switch (fmt) {
      case "currency":
        return `$${val.toLocaleString()}`
      case "percentage":
        return `${val}%`
      default:
        return val.toLocaleString()
    }
  }

  return (
    <Card className={cn(className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{formatValue(value, format)}</div>
        <TrendIndicator change={change} trend={trend} />
      </CardContent>
    </Card>
  )
}
