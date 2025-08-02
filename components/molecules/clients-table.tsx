"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PaymentStatusBadge } from "@/components/atoms/payment-status-badge"
import { Button } from "@/components/ui/button"
import { Eye, MessageCircle } from "lucide-react"
import { ClientsTableMobile } from "./clients-table-mobile"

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
    <div className="w-full">
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[200px]">Cliente</TableHead>
              <TableHead className="min-w-[180px]">Vehículo</TableHead>
              <TableHead className="min-w-[120px]">Préstamo</TableHead>
              <TableHead className="min-w-[100px]">Pagado</TableHead>
              <TableHead className="min-w-[100px]">Pendiente</TableHead>
              <TableHead className="min-w-[100px]">Status</TableHead>
              <TableHead className="min-w-[120px]">Próximo Pago</TableHead>
              <TableHead className="min-w-[100px] text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clients.map((client) => (
              <TableRow key={client.id}>
                <TableCell className="flex items-center gap-3">
                  <Avatar className="h-8 w-8 shrink-0">
                    <AvatarImage src={client.avatar || "/placeholder.svg"} alt={client.name} />
                    <AvatarFallback>
                      {client.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="font-medium truncate">{client.name}</div>
                    <div className="text-sm text-muted-foreground">{client.cedula}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="font-medium text-sm">{client.vehicle}</div>
                </TableCell>
                <TableCell className="font-medium">${client.loanAmount.toLocaleString()}</TableCell>
                <TableCell className="text-green-600 font-medium">${client.paidAmount.toLocaleString()}</TableCell>
                <TableCell className="text-red-600 font-medium">${client.pendingAmount.toLocaleString()}</TableCell>
                <TableCell>
                  <PaymentStatusBadge status={client.status} />
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {new Date(client.nextPayment).toLocaleDateString("es-ES")}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center gap-1 justify-end">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden">
        <ClientsTableMobile clients={clients} />
      </div>
    </div>
  )
}
