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
        // Formato más compacto para móviles
        if (val >= 1000000) {
          return `$${(val / 1000000).toFixed(1)}M`
        } else if (val >= 1000) {
          return `$${(val / 1000).toFixed(0)}K`
        }
        return `$${val.toLocaleString()}`
      case "percentage":
        return `${val}%`
      default:
        if (val >= 1000) {
          return `${(val / 1000).toFixed(1)}K`
        }
        return val.toLocaleString()
    }
  }

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-3 pt-3">
        <CardTitle className="text-xs sm:text-sm font-medium leading-tight line-clamp-2">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
      </CardHeader>
      <CardContent className="px-3 pb-3">
        <div className="text-lg sm:text-2xl font-bold leading-tight truncate">{formatValue(value, format)}</div>
        <TrendIndicator change={change} trend={trend} />
      </CardContent>
    </Card>
  )
}
