"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { UsersTable } from "@/components/molecules/users-table"

// Fake users data
const usersData = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    status: "active",
    lastActive: "2 minutes ago",
    revenue: 1250.0,
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "2",
    name: "Sarah Wilson",
    email: "sarah@example.com",
    status: "inactive",
    lastActive: "1 hour ago",
    revenue: 890.5,
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@example.com",
    status: "active",
    lastActive: "5 minutes ago",
    revenue: 2100.75,
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emily@example.com",
    status: "pending",
    lastActive: "30 minutes ago",
    revenue: 450.25,
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "5",
    name: "Alex Brown",
    email: "alex@example.com",
    status: "active",
    lastActive: "1 minute ago",
    revenue: 3200.0,
    avatar: "/placeholder.svg?height=32&width=32",
  },
]

interface UsersMonitoringProps {
  statusFilter: string
}

export function UsersMonitoring({ statusFilter }: UsersMonitoringProps) {
  const filteredUsers = statusFilter === "all" ? usersData : usersData.filter((user) => user.status === statusFilter)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Users Monitoring</CardTitle>
        <CardDescription>Real-time user activity and status</CardDescription>
      </CardHeader>
      <CardContent>
        <UsersTable users={filteredUsers} />
      </CardContent>
    </Card>
  )
}
