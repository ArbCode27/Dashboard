"use client"

import { Progress } from "@/components/ui/progress"

interface VehicleStatsCardProps {
  brand: string
  count: number
  avgPrice: number
  color: string
  total: number
}

export function VehicleStatsCard({ brand, count, avgPrice, color, total }: VehicleStatsCardProps) {
  const percentage = (count / total) * 100

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${color}`} />
          <span className="font-medium">{brand}</span>
        </div>
        <span className="text-muted-foreground">{count} vehículos</span>
      </div>
      <Progress value={percentage} className="h-2" />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{percentage.toFixed(1)}%</span>
        <span>Promedio: ${avgPrice.toLocaleString()}</span>
      </div>
    </div>
  )
}
