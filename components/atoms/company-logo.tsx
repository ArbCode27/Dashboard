"use client"

import { Car } from "lucide-react"

export function CompanyLogo() {
  return (
    <div className="flex items-center gap-2 px-2 py-1">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Car className="h-4 w-4" />
      </div>
      <div className="flex flex-col">
        <span className="text-lg font-semibold">AutoFinance</span>
        <span className="text-xs text-muted-foreground">Pro Dashboard</span>
      </div>
    </div>
  )
}
