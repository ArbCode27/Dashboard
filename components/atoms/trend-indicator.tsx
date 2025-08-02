"use client"

import { TrendingDown, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"

interface TrendIndicatorProps {
  change: number
  trend: "up" | "down"
}

export function TrendIndicator({ change, trend }: TrendIndicatorProps) {
  const isPositive = trend === "up"

  return (
    <p className={cn("text-xs flex items-center gap-1", isPositive ? "text-green-600" : "text-red-600")}>
      {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
      {isPositive ? "+" : ""}
      {change}% vs mes anterior
    </p>
  )
}
