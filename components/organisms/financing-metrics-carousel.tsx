"use client"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { FinancingMetricCard } from "@/components/molecules/financing-metric-card"
import { AlertTriangle, Car, CreditCard, DollarSign, TrendingUp, Users } from "lucide-react"

// Datos simulados para métricas de financiamiento
const getFinancingMetrics = (dateRange: string) => {
  const multiplier = dateRange === "30d" ? 1 : dateRange === "7d" ? 0.3 : 2.5

  return [
    {
      id: "totalFinanced",
      title: "Total Financiado",
      value: 2450000 * multiplier,
      change: 15.2,
      trend: "up" as const,
      format: "currency" as const,
      icon: DollarSign,
    },
    {
      id: "pendingPayments",
      title: "Pagos Pendientes",
      value: 185000 * multiplier,
      change: -8.1,
      trend: "down" as const,
      format: "currency" as const,
      icon: CreditCard,
    },
    {
      id: "activeClients",
      title: "Clientes Activos",
      value: Math.round(342 * multiplier),
      change: 12.3,
      trend: "up" as const,
      format: "number" as const,
      icon: Users,
    },
    {
      id: "vehiclesFinanced",
      title: "Vehículos",
      value: Math.round(89 * multiplier),
      change: 5.7,
      trend: "up" as const,
      format: "number" as const,
      icon: Car,
    },
    {
      id: "defaultRate",
      title: "Tasa Morosidad",
      value: 4.2,
      change: -1.3,
      trend: "down" as const,
      format: "percentage" as const,
      icon: AlertTriangle,
    },
    {
      id: "avgLoanAmount",
      title: "Préstamo Promedio",
      value: 28500,
      change: 3.8,
      trend: "up" as const,
      format: "currency" as const,
      icon: TrendingUp,
    },
  ]
}

interface FinancingMetricsCarouselProps {
  dateRange: string
}

export function FinancingMetricsCarousel({ dateRange }: FinancingMetricsCarouselProps) {
  const metrics = getFinancingMetrics(dateRange)

  return (
    <div className="w-full overflow-hidden">
      {/* Desktop Grid - Hidden on mobile */}
      <div className="hidden lg:grid lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {metrics.map((metric) => (
          <FinancingMetricCard
            key={metric.id}
            title={metric.title}
            value={metric.value}
            change={metric.change}
            trend={metric.trend}
            format={metric.format}
            icon={metric.icon}
            className={metric.id === "totalFinanced" || metric.id === "pendingPayments" ? "xl:col-span-2" : ""}
          />
        ))}
      </div>

      {/* Mobile/Tablet Carousel - Hidden on desktop */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 className="text-base sm:text-lg font-semibold">Métricas Principales</h2>
        </div>
        <Carousel className="w-full" opts={{ align: "start", loop: true }}>
          <CarouselContent className="-ml-1">
            {metrics.map((metric) => (
              <CarouselItem key={metric.id} className="pl-1 basis-[85%] xs:basis-[75%] sm:basis-1/2">
                <div className="p-1">
                  <FinancingMetricCard
                    title={metric.title}
                    value={metric.value}
                    change={metric.change}
                    trend={metric.trend}
                    format={metric.format}
                    icon={metric.icon}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center gap-2 mt-4">
            <CarouselPrevious className="relative static translate-y-0 h-8 w-8" />
            <CarouselNext className="relative static translate-y-0 h-8 w-8" />
          </div>
        </Carousel>
      </div>
    </div>
  )
}
