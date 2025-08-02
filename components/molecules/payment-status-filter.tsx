"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface PaymentStatusFilterProps {
  value: string
  onChange: (value: string) => void
}

export function PaymentStatusFilter({ value, onChange }: PaymentStatusFilterProps) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-40">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">Todos los Status</SelectItem>
        <SelectItem value="al-dia">Al Día</SelectItem>
        <SelectItem value="en-proceso">En Proceso</SelectItem>
        <SelectItem value="moroso">Moroso</SelectItem>
      </SelectContent>
    </Select>
  )
}
