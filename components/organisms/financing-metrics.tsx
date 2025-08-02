"use client"

import { FinancingMetricCard } from "@/components/molecules/financing-metric-card"
import { AlertTriangle, Car, CreditCard, DollarSign, TrendingUp, Users } from "lucide-react"

// Datos simulados para métricas de financiamiento
const getFinancingMetrics = (dateRange: string) => {
  const multiplier = dateRange === "30d" ? 1 : dateRange === "7d" ? 0.3 : 2.5

  return {
    totalFinanced: {
      value: 2450000 * multiplier,
      change: 15.2,
      trend: "up" as const,
      format: "currency",
    },
    pendingPayments: {
      value: 185000 * multiplier,
      change: -8.1,
      trend: "down" as const,
      format: "currency",
    },
    activeClients: {
      value: Math.round(342 * multiplier),
      change: 12.3,
      trend: "up" as const,
      format: "number",
    },
    vehiclesFinanced: {
      value: Math.round(89 * multiplier),
      change: 5.7,
      trend: "up" as const,
      format: "number",
    },
    defaultRate: {
      value: 4.2,
      change: -1.3,
      trend: "down" as const,
      format: "percentage",
    },
    avgLoanAmount: {
      value: 28500,
      change: 3.8,
      trend: "up" as const,
      format: "currency",
    },
  }
}

interface FinancingMetricsProps {
  dateRange: string
}

export function FinancingMetrics({ dateRange }: FinancingMetricsProps) {
  const metrics = getFinancingMetrics(dateRange)

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      <FinancingMetricCard
        title="Total Financiado"
        value={metrics.totalFinanced.value}
        change={metrics.totalFinanced.change}
        trend={metrics.totalFinanced.trend}
        format={metrics.totalFinanced.format}
        icon={DollarSign}
        className="xl:col-span-2"
      />
      <FinancingMetricCard
        title="Pagos Pendientes"
        value={metrics.pendingPayments.value}
        change={metrics.pendingPayments.change}
        trend={metrics.pendingPayments.trend}
        format={metrics.pendingPayments.format}
        icon={CreditCard}
        className="xl:col-span-2"
      />
      <FinancingMetricCard
        title="Clientes Activos"
        value={metrics.activeClients.value}
        change={metrics.activeClients.change}
        trend={metrics.activeClients.trend}
        format={metrics.activeClients.format}
        icon={Users}
      />
      <FinancingMetricCard
        title="Vehículos"
        value={metrics.vehiclesFinanced.value}
        change={metrics.vehiclesFinanced.change}
        trend={metrics.vehiclesFinanced.trend}
        format={metrics.vehiclesFinanced.format}
        icon={Car}
      />
      <FinancingMetricCard
        title="Tasa Morosidad"
        value={metrics.defaultRate.value}
        change={metrics.defaultRate.change}
        trend={metrics.defaultRate.trend}
        format={metrics.defaultRate.format}
        icon={AlertTriangle}
        className="xl:col-span-2"
      />
      <FinancingMetricCard
        title="Préstamo Promedio"
        value={metrics.avgLoanAmount.value}
        change={metrics.avgLoanAmount.change}
        trend={metrics.avgLoanAmount.trend}
        format={metrics.avgLoanAmount.format}
        icon={TrendingUp}
        className="xl:col-span-2"
      />
    </div>
  )
}
