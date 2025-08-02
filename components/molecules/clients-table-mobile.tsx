"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PaymentStatusBadge } from "@/components/atoms/payment-status-badge"
import { Button } from "@/components/ui/button"
import { Eye, MessageCircle, Phone } from "lucide-react"
import { Card } from "@/components/ui/card"

interface Client {
  id: string
  name: string
  cedula: string
  vehicle: string
  loanAmount: number
  paidAmount: number
  pendingAmount: number
  status: string
  lastPayment: string
  nextPayment: string
  avatar: string
}

interface ClientsTableMobileProps {
  clients: Client[]
}

export function ClientsTableMobile({ clients }: ClientsTableMobileProps) {
  return (
    <div className="space-y-3">
      {clients.map((client) => (
        <Card key={client.id} className="p-3">
          <div className="space-y-3">
            {/* Header with avatar and status */}
            <div className="flex items-start gap-3">
              <Avatar className="h-10 w-10 shrink-0">
                <AvatarImage src={client.avatar || "/placeholder.svg"} alt={client.name} />
                <AvatarFallback className="text-xs">
                  {client.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm leading-tight">{client.name}</div>
                <div className="text-xs text-muted-foreground">{client.cedula}</div>
              </div>
              <PaymentStatusBadge status={client.status} />
            </div>

            {/* Vehicle info */}
            <div className="text-xs text-muted-foreground bg-muted/50 rounded p-2">{client.vehicle}</div>

            {/* Financial info grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <span className="text-muted-foreground">Préstamo</span>
                <div className="font-semibold">${client.loanAmount.toLocaleString()}</div>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground">Pagado</span>
                <div className="font-semibold text-green-600">${client.paidAmount.toLocaleString()}</div>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground">Pendiente</span>
                <div className="font-semibold text-red-600">${client.pendingAmount.toLocaleString()}</div>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground">Próximo pago</span>
                <div className="font-semibold text-xs">
                  {new Date(client.nextPayment).toLocaleDateString("es-ES", {
                    day: "2-digit",
                    month: "short",
                  })}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2 pt-1">
              <Button variant="outline" size="sm" className="flex-1 h-8 text-xs bg-transparent">
                <Eye className="h-3 w-3 mr-1" />
                Ver
              </Button>
              <Button variant="outline" size="sm" className="flex-1 h-8 text-xs bg-transparent">
                <MessageCircle className="h-3 w-3 mr-1" />
                Chat
              </Button>
              <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-transparent">
                <Phone className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
