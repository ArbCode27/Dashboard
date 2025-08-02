"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ClientsTable } from "@/components/molecules/clients-table"

// Datos simulados de clientes
const clientsData = [
  {
    id: "1",
    name: "Carlos Rodríguez",
    cedula: "V-12345678",
    vehicle: "Toyota Corolla 2023",
    loanAmount: 25000,
    paidAmount: 15000,
    pendingAmount: 10000,
    status: "al-dia",
    lastPayment: "2024-01-15",
    nextPayment: "2024-02-15",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "2",
    name: "María González",
    cedula: "V-87654321",
    vehicle: "Honda Civic 2022",
    loanAmount: 22000,
    paidAmount: 8000,
    pendingAmount: 14000,
    status: "en-proceso",
    lastPayment: "2024-01-10",
    nextPayment: "2024-02-10",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "3",
    name: "José Martínez",
    cedula: "V-11223344",
    vehicle: "Chevrolet Spark 2023",
    loanAmount: 18000,
    paidAmount: 12000,
    pendingAmount: 6000,
    status: "moroso",
    lastPayment: "2023-11-15",
    nextPayment: "2023-12-15",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "4",
    name: "Ana Pérez",
    cedula: "V-55667788",
    vehicle: "Nissan Sentra 2023",
    loanAmount: 26500,
    paidAmount: 20000,
    pendingAmount: 6500,
    status: "al-dia",
    lastPayment: "2024-01-12",
    nextPayment: "2024-02-12",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "5",
    name: "Luis Hernández",
    cedula: "V-99887766",
    vehicle: "Ford Fiesta 2022",
    loanAmount: 19500,
    paidAmount: 5000,
    pendingAmount: 14500,
    status: "en-proceso",
    lastPayment: "2024-01-08",
    nextPayment: "2024-02-08",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "6",
    name: "Carmen Silva",
    cedula: "V-44556677",
    vehicle: "Hyundai Accent 2023",
    loanAmount: 21000,
    paidAmount: 18000,
    pendingAmount: 3000,
    status: "al-dia",
    lastPayment: "2024-01-14",
    nextPayment: "2024-02-14",
    avatar: "/placeholder.svg?height=32&width=32",
  },
]

interface ClientsMonitoringProps {
  statusFilter: string
  searchQuery: string
}

export function ClientsMonitoring({ statusFilter, searchQuery }: ClientsMonitoringProps) {
  const filteredClients = clientsData.filter((client) => {
    const matchesStatus = statusFilter === "all" || client.status === statusFilter
    const matchesSearch =
      searchQuery === "" ||
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.cedula.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesStatus && matchesSearch
  })

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <CardTitle className="text-base sm:text-lg">Monitoreo de Clientes</CardTitle>
        <CardDescription className="text-sm">
          Estado de pagos y financiamiento de vehículos ({filteredClients.length} clientes)
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0 lg:p-6">
        <ClientsTable clients={filteredClients} />
      </CardContent>
    </Card>
  )
}
