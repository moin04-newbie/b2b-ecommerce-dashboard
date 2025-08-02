"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, Package } from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const revenueData = [
  { month: "Jan", revenue: 45000, cost: 32000 },
  { month: "Feb", revenue: 52000, cost: 38000 },
  { month: "Mar", revenue: 48000, cost: 35000 },
  { month: "Apr", revenue: 61000, cost: 42000 },
  { month: "May", revenue: 55000, cost: 39000 },
  { month: "Jun", revenue: 67000, cost: 45000 },
]

const unitsSoldData = [
  { name: "Electronics", value: 400, color: "#A88FEF" },
  { name: "Clothing", value: 300, color: "#0B1A2E" },
  { name: "Home & Garden", value: 200, color: "#6B7280" },
  { name: "Sports", value: 100, color: "#E5E7EB" },
]

const topProducts = [
  { id: 1, name: "Wireless Headphones", sales: 1234, revenue: "$24,680", growth: "+12%" },
  { id: 2, name: "Smart Watch", sales: 987, revenue: "$19,740", growth: "+8%" },
  { id: 3, name: "Laptop Stand", sales: 756, revenue: "$15,120", growth: "-3%" },
  { id: 4, name: "USB-C Hub", sales: 654, revenue: "$13,080", growth: "+15%" },
  { id: 5, name: "Bluetooth Speaker", sales: 543, revenue: "$10,860", growth: "+5%" },
]

export function DashboardContent() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1A2E]">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your business.</p>
        </div>
        <div className="flex items-center gap-4">
          <Select defaultValue="today">
            <SelectTrigger className="w-40 rounded-2xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">Last Week</SelectItem>
              <SelectItem value="month">Last Month</SelectItem>
              <SelectItem value="year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Gross Sales</p>
                <p className="text-2xl font-bold text-[#0B1A2E]">$67,890</p>
                <p className="text-sm text-green-600 flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +12.5%
                </p>
              </div>
              <div className="p-3 bg-[#A88FEF]/10 rounded-2xl">
                <DollarSign className="w-6 h-6 text-[#A88FEF]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Average Sales</p>
                <p className="text-2xl font-bold text-[#0B1A2E]">$11,315</p>
                <p className="text-sm text-green-600 flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +8.2%
                </p>
              </div>
              <div className="p-3 bg-[#A88FEF]/10 rounded-2xl">
                <ShoppingBag className="w-6 h-6 text-[#A88FEF]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">New Sales</p>
                <p className="text-2xl font-bold text-[#0B1A2E]">234</p>
                <p className="text-sm text-red-600 flex items-center mt-1">
                  <TrendingDown className="w-4 h-4 mr-1" />
                  -2.1%
                </p>
              </div>
              <div className="p-3 bg-[#A88FEF]/10 rounded-2xl">
                <Users className="w-6 h-6 text-[#A88FEF]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Gross Profits</p>
                <p className="text-2xl font-bold text-[#0B1A2E]">$22,890</p>
                <p className="text-sm text-green-600 flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +15.3%
                </p>
              </div>
              <div className="p-3 bg-[#A88FEF]/10 rounded-2xl">
                <Package className="w-6 h-6 text-[#A88FEF]" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue vs Cost Chart */}
        <Card className="lg:col-span-2 rounded-2xl border-0 shadow-lg bg-white">
          <CardHeader>
            <CardTitle className="text-[#0B1A2E]">Revenue vs Cost</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stackId="1" stroke="#A88FEF" fill="#A88FEF" fillOpacity={0.6} />
                <Area type="monotone" dataKey="cost" stackId="2" stroke="#0B1A2E" fill="#0B1A2E" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Units Sold Doughnut Chart */}
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardHeader>
            <CardTitle className="text-[#0B1A2E]">Units Sold</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={unitsSoldData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {unitsSoldData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {unitsSoldData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-gray-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Products Table */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Top Products</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Product Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Sales</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Revenue</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Growth</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-medium text-[#0B1A2E]">{product.name}</td>
                    <td className="py-3 px-4 text-gray-600">{product.sales.toLocaleString()}</td>
                    <td className="py-3 px-4 text-gray-600">{product.revenue}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`text-sm font-medium ${
                          product.growth.startsWith("+") ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {product.growth}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
