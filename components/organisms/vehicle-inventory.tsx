"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { VehicleStatsCard } from "@/components/molecules/vehicle-stats-card"
import { Car } from "lucide-react"

// Datos simulados de inventario de vehículos
const vehicleStats = [
  {
    brand: "Toyota",
    count: 25,
    avgPrice: 24500,
    color: "bg-blue-500",
  },
  {
    brand: "Honda",
    count: 18,
    avgPrice: 23200,
    color: "bg-green-500",
  },
  {
    brand: "Chevrolet",
    count: 15,
    avgPrice: 19800,
    color: "bg-yellow-500",
  },
  {
    brand: "Nissan",
    count: 12,
    avgPrice: 22100,
    color: "bg-purple-500",
  },
  {
    brand: "Ford",
    count: 10,
    avgPrice: 20500,
    color: "bg-red-500",
  },
  {
    brand: "Hyundai",
    count: 8,
    avgPrice: 18900,
    color: "bg-indigo-500",
  },
]

export function VehicleInventory() {
  const totalVehicles = vehicleStats.reduce((sum, stat) => sum + stat.count, 0)
  const avgTotalPrice = vehicleStats.reduce((sum, stat) => sum + stat.avgPrice * stat.count, 0) / totalVehicles

  return (
    <div className="space-y-6">
      <Card className="h-fit overflow-hidden">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
            <Car className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
            <span className="truncate">Inventario de Vehículos</span>
          </CardTitle>
          <CardDescription className="text-sm">{totalVehicles} vehículos financiados</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-muted-foreground text-xs">Total Vehículos</p>
              <p className="text-xl sm:text-2xl font-bold">{totalVehicles}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Precio Promedio</p>
              <p className="text-xl sm:text-2xl font-bold">${(avgTotalPrice / 1000).toFixed(0)}K</p>
            </div>
          </div>

          <div className="space-y-3">
            {vehicleStats.map((stat) => (
              <VehicleStatsCard key={stat.brand} {...stat} total={totalVehicles} />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
