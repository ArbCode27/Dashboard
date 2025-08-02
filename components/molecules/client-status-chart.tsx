"use client"

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"

// Datos simulados de status de clientes
const statusData = [
  { name: "Al Día", value: 65, color: "#22c55e" },
  { name: "En Proceso", value: 25, color: "#f59e0b" },
  { name: "Moroso", value: 10, color: "#ef4444" },
]

export function ClientStatusChart() {
  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={statusData} cx="50%" cy="50%" innerRadius={40} outerRadius={80} paddingAngle={5} dataKey="value">
            {statusData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload
                return (
                  <div className="rounded-lg border bg-background p-2 shadow-sm text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: data.color }} />
                      <span className="font-medium">{data.name}</span>
                    </div>
                    <div className="text-lg font-bold">{data.value}%</div>
                  </div>
                )
              }
              return null
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend for mobile */}
      <div className="flex justify-center gap-4 mt-2 text-xs">
        {statusData.map((entry) => (
          <div key={entry.name} className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span>{entry.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
