"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PaymentTrendsChart } from "@/components/molecules/payment-trends-chart"
import { ClientStatusChart } from "@/components/molecules/client-status-chart"

interface FinancingChartsProps {
  dateRange: string
}

export function FinancingCharts({ dateRange }: FinancingChartsProps) {
  return (
    <div className="grid gap-4 lg:gap-6 lg:grid-cols-2">
      <Card className="overflow-hidden">
        <CardHeader className="pb-3">
          <CardTitle className="text-base sm:text-lg">Tendencia de Pagos</CardTitle>
          <CardDescription className="text-sm">
            Pagos recibidos vs pendientes - últimos{" "}
            {dateRange === "7d" ? "7 días" : dateRange === "30d" ? "30 días" : "90 días"}
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-4 px-2 sm:px-6">
          <PaymentTrendsChart dateRange={dateRange} />
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <CardHeader className="pb-3">
          <CardTitle className="text-base sm:text-lg">Status de Clientes</CardTitle>
          <CardDescription className="text-sm">Distribución por estado de pago</CardDescription>
        </CardHeader>
        <CardContent className="pb-4 px-2 sm:px-6">
          <ClientStatusChart />
        </CardContent>
      </Card>
    </div>
  )
}
