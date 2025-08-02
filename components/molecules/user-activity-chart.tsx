"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

// Fake hourly activity data
const activityData = [
  { hour: "00", users: 45 },
  { hour: "01", users: 32 },
  { hour: "02", users: 28 },
  { hour: "03", users: 25 },
  { hour: "04", users: 30 },
  { hour: "05", users: 42 },
  { hour: "06", users: 68 },
  { hour: "07", users: 95 },
  { hour: "08", users: 120 },
  { hour: "09", users: 145 },
  { hour: "10", users: 165 },
  { hour: "11", users: 180 },
  { hour: "12", users: 195 },
  { hour: "13", users: 175 },
  { hour: "14", users: 160 },
  { hour: "15", users: 155 },
  { hour: "16", users: 140 },
  { hour: "17", users: 125 },
  { hour: "18", users: 110 },
  { hour: "19", users: 95 },
  { hour: "20", users: 85 },
  { hour: "21", users: 75 },
  { hour: "22", users: 65 },
  { hour: "23", users: 55 },
]

export function UserActivityChart() {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={activityData}>
        <XAxis dataKey="hour" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
        <Tooltip
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-background p-2 shadow-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-muted-foreground">Hour</span>
                      <span className="font-bold text-muted-foreground">{label}:00</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-muted-foreground">Users</span>
                      <span className="font-bold">{payload[0].value}</span>
                    </div>
                  </div>
                </div>
              )
            }
            return null
          }}
        />
        <Bar dataKey="users" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
