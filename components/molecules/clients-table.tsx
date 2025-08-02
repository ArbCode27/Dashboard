"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PaymentStatusBadge } from "@/components/atoms/payment-status-badge"
import { Button } from "@/components/ui/button"
import { Eye, MessageCircle } from "lucide-react"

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

interface ClientsTableProps {
  clients: Client[]
}

export function ClientsTable({ clients }: ClientsTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Cliente</TableHead>
          <TableHead>Vehículo</TableHead>
          <TableHead>Monto Préstamo</TableHead>
          <TableHead>Pagado</TableHead>
          <TableHead>Pendiente</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Próximo Pago</TableHead>
          <TableHead className="text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {clients.map((client) => (
          <TableRow key={client.id}>
            <TableCell className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={client.avatar || "/placeholder.svg"} alt={client.name} />
                <AvatarFallback>
                  {client.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium">{client.name}</div>
                <div className="text-sm text-muted-foreground">{client.cedula}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="font-medium">{client.vehicle}</div>
            </TableCell>
            <TableCell className="font-medium">${client.loanAmount.toLocaleString()}</TableCell>
            <TableCell className="text-green-600 font-medium">${client.paidAmount.toLocaleString()}</TableCell>
            <TableCell className="text-red-600 font-medium">${client.pendingAmount.toLocaleString()}</TableCell>
            <TableCell>
              <PaymentStatusBadge status={client.status} />
            </TableCell>
            <TableCell className="text-muted-foreground">
              {new Date(client.nextPayment).toLocaleDateString("es-ES")}
            </TableCell>
            <TableCell className="text-right">
              <div className="flex items-center gap-2 justify-end">
                <Button variant="ghost" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <MessageCircle className="h-4 w-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
