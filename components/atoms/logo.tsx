"use client"

import { BarChart3 } from "lucide-react"

export function Logo() {
  return (
    <div className="flex items-center gap-2 px-2 py-1">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <BarChart3 className="h-4 w-4" />
      </div>
      <span className="text-lg font-semibold">Analytics Pro</span>
    </div>
  )
}
