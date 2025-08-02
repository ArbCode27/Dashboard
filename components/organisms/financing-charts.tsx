"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PaymentTrendsChart } from "@/components/molecules/payment-trends-chart"
import { ClientStatusChart } from "@/components/molecules/client-status-chart"

interface FinancingChartsProps {
  dateRange: string
}

export function FinancingCharts({ dateRange }: FinancingChartsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Tendencia de Pagos</CardTitle>
          <CardDescription>
            Pagos recibidos vs pendientes - últimos{" "}
            {dateRange === "7d" ? "7 días" : dateRange === "30d" ? "30 días" : "90 días"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <PaymentTrendsChart dateRange={dateRange} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Status de Clientes</CardTitle>
          <CardDescription>Distribución por estado de pago</CardDescription>
        </CardHeader>
        <CardContent>
          <ClientStatusChart />
        </CardContent>
      </Card>
    </div>
  )
}
