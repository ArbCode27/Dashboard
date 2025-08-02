"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

// Datos simulados de tendencias de pago
const generatePaymentData = (dateRange: string) => {
  const days = dateRange === "7d" ? 7 : dateRange === "30d" ? 30 : 90
  const data = []

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)

    data.push({
      date: date.toLocaleDateString("es-ES", { month: "short", day: "numeric" }),
      pagosRecibidos: Math.floor(Math.random() * 50000) + 20000,
      pagosPendientes: Math.floor(Math.random() * 30000) + 10000,
    })
  }

  return data
}

interface PaymentTrendsChartProps {
  dateRange: string
}

export function PaymentTrendsChart({ dateRange }: PaymentTrendsChartProps) {
  const data = generatePaymentData(dateRange)

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
        <XAxis
          dataKey="date"
          stroke="#888888"
          fontSize={10}
          tickLine={false}
          axisLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          stroke="#888888"
          fontSize={10}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          width={40}
        />
        <Tooltip
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-background p-2 shadow-sm text-xs">
                  <div className="grid gap-1">
                    <div className="font-medium">{label}</div>
                    <div className="grid grid-cols-1 gap-1">
                      <div className="flex justify-between">
                        <span className="text-green-600">Recibidos:</span>
                        <span className="font-bold text-green-600">
                          ${((payload[0].value as number) / 1000).toFixed(0)}k
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-red-600">Pendientes:</span>
                        <span className="font-bold text-red-600">
                          ${((payload[1].value as number) / 1000).toFixed(0)}k
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            }
            return null
          }}
        />
        <Line type="monotone" dataKey="pagosRecibidos" strokeWidth={2} stroke="#22c55e" dot={false} />
        <Line type="monotone" dataKey="pagosPendientes" strokeWidth={2} stroke="#ef4444" dot={false} />
      </LineChart>
    </ResponsiveContainer>
  )
}
