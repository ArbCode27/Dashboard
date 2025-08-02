"use client"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface PaymentStatusBadgeProps {
  status: string
}

export function PaymentStatusBadge({ status }: PaymentStatusBadgeProps) {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case "al-dia":
        return {
          label: "Al Día",
          className: "bg-green-100 text-green-800 hover:bg-green-100",
        }
      case "en-proceso":
        return {
          label: "En Proceso",
          className: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100",
        }
      case "moroso":
        return {
          label: "Moroso",
          className: "bg-red-100 text-red-800 hover:bg-red-100",
        }
      default:
        return {
          label: status,
          className: "bg-gray-100 text-gray-800 hover:bg-gray-100",
        }
    }
  }

  const config = getStatusConfig(status)

  return (
    <Badge variant="secondary" className={cn(config.className)}>
      {config.label}
    </Badge>
  )
}
