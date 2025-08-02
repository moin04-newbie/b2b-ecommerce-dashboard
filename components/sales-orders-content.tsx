"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Download } from "lucide-react"
import { useState } from "react"

const ordersData = [
  {
    id: "ORD-001",
    buyer: "TechCorp Inc.",
    product: "Wireless Headphones",
    quantity: 50,
    price: "$2,450",
    status: "Shipped",
    date: "2024-01-15",
    timeline: ["Ordered", "Confirmed", "Processing", "Shipped"],
  },
  {
    id: "ORD-002",
    buyer: "Global Solutions",
    product: "Smart Watch",
    quantity: 25,
    price: "$1,875",
    status: "Pending",
    date: "2024-01-14",
    timeline: ["Ordered", "Pending"],
  },
  {
    id: "ORD-003",
    buyer: "Office Dynamics",
    product: "Laptop Stand",
    quantity: 100,
    price: "$3,200",
    status: "Processing",
    date: "2024-01-13",
    timeline: ["Ordered", "Confirmed", "Processing"],
  },
  {
    id: "ORD-004",
    buyer: "StartupHub",
    product: "USB-C Hub",
    quantity: 75,
    price: "$2,850",
    status: "Cancelled",
    date: "2024-01-12",
    timeline: ["Ordered", "Cancelled"],
  },
  {
    id: "ORD-005",
    buyer: "Enterprise Co.",
    product: "Bluetooth Speaker",
    quantity: 30,
    price: "$1,650",
    status: "Delivered",
    date: "2024-01-11",
    timeline: ["Ordered", "Confirmed", "Processing", "Shipped", "Delivered"],
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "Pending":
      return "bg-yellow-100 text-yellow-800"
    case "Processing":
      return "bg-blue-100 text-blue-800"
    case "Shipped":
      return "bg-purple-100 text-purple-800"
    case "Delivered":
      return "bg-green-100 text-green-800"
    case "Cancelled":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function SalesOrdersContent() {
  const [orders, setOrders] = useState(ordersData)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [sortBy, setSortBy] = useState("date")

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders(orders.map((order) => (order.id === orderId ? { ...order, status: newStatus } : order)))
  }

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.buyer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status.toLowerCase() === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1A2E]">Sales Orders</h1>
          <p className="text-gray-600 mt-1">Manage and track all your B2B orders</p>
        </div>
        <Button className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl">
          <Download className="w-4 h-4 mr-2" />
          Export Orders
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0B1A2E]">{orders.filter((o) => o.status === "Pending").length}</p>
              <p className="text-sm text-gray-600 mt-1">Pending Orders</p>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0B1A2E]">
                {orders.filter((o) => o.status === "Processing").length}
              </p>
              <p className="text-sm text-gray-600 mt-1">Processing</p>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0B1A2E]">{orders.filter((o) => o.status === "Shipped").length}</p>
              <p className="text-sm text-gray-600 mt-1">Shipped</p>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0B1A2E]">
                {orders.filter((o) => o.status === "Delivered").length}
              </p>
              <p className="text-sm text-gray-600 mt-1">Delivered</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="relative flex-1 min-w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search orders..."
                className="pl-10 rounded-2xl"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40 rounded-2xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="shipped">Shipped</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="date">
              <SelectTrigger className="w-40 rounded-2xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Sort by Date</SelectItem>
                <SelectItem value="amount">Sort by Amount</SelectItem>
                <SelectItem value="status">Sort by Status</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Order Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Order ID</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Buyer</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Product</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Quantity</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Total</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-medium text-[#0B1A2E]">{order.id}</td>
                    <td className="py-3 px-4 text-gray-600">{order.buyer}</td>
                    <td className="py-3 px-4 text-gray-600">{order.product}</td>
                    <td className="py-3 px-4 text-gray-600">{order.quantity}</td>
                    <td className="py-3 px-4 font-medium text-[#0B1A2E]">{order.price}</td>
                    <td className="py-3 px-4">
                      <Badge className={`rounded-full ${getStatusColor(order.status)}`}>{order.status}</Badge>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{order.date}</td>
                    <td className="py-3 px-4">
                      <Select onValueChange={(value) => updateOrderStatus(order.id, value)}>
                        <SelectTrigger className="w-40 rounded-2xl">
                          <SelectValue placeholder="Update Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="processing">Processing</SelectItem>
                          <SelectItem value="shipped">Shipped</SelectItem>
                          <SelectItem value="delivered">Delivered</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Order Timeline */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Recent Order Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {filteredOrders.slice(0, 3).map((order) => (
              <div key={order.id} className="border-l-4 border-[#A88FEF] pl-6 pb-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-[#0B1A2E]">
                    {order.id} - {order.buyer}
                  </h3>
                  <Badge className={`rounded-full ${getStatusColor(order.status)}`}>{order.status}</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  {order.product} × {order.quantity} - {order.price}
                </p>
                <div className="flex items-center space-x-4">
                  {order.timeline.map((step, index) => (
                    <div key={index} className="flex items-center">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          index < order.timeline.length - 1 ? "bg-[#A88FEF]" : "bg-gray-300"
                        }`}
                      />
                      <span className="ml-2 text-sm text-gray-600">{step}</span>
                      {index < order.timeline.length - 1 && <div className="w-8 h-px bg-gray-300 ml-2" />}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
