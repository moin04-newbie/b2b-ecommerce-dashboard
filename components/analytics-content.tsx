"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { TrendingUp, Activity, Target, Users } from "lucide-react"

const salesTrendsData = [
  { month: "Jan", sales: 45000, orders: 234, customers: 156 },
  { month: "Feb", sales: 52000, orders: 267, customers: 189 },
  { month: "Mar", sales: 48000, orders: 245, customers: 167 },
  { month: "Apr", sales: 61000, orders: 312, customers: 203 },
  { month: "May", sales: 55000, orders: 289, customers: 178 },
  { month: "Jun", sales: 67000, orders: 345, customers: 234 },
]

const productPerformanceData = [
  { product: "Headphones", performance: 85, sales: 1234 },
  { product: "Smart Watch", performance: 72, sales: 987 },
  { product: "Laptop Stand", performance: 68, sales: 756 },
  { product: "USB Hub", performance: 91, sales: 654 },
  { product: "Speaker", performance: 59, sales: 543 },
]

const kpiData = [
  { label: "Conversion Rate", value: "3.2%", change: "+0.5%", trend: "up" },
  { label: "Avg Order Value", value: "$156", change: "+$12", trend: "up" },
  { label: "Customer Lifetime Value", value: "$2,340", change: "-$45", trend: "down" },
  { label: "Return Rate", value: "2.1%", change: "-0.3%", trend: "up" },
]

export function AnalyticsContent() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1A2E]">Analytics</h1>
          <p className="text-gray-600 mt-1">Deep insights into your business performance</p>
        </div>
        <div className="flex items-center gap-4">
          <Select defaultValue="region">
            <SelectTrigger className="w-40 rounded-2xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="region">By Region</SelectItem>
              <SelectItem value="product">By Product</SelectItem>
              <SelectItem value="supplier">By Supplier</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="month">
            <SelectTrigger className="w-40 rounded-2xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Last Week</SelectItem>
              <SelectItem value="month">Last Month</SelectItem>
              <SelectItem value="quarter">Last Quarter</SelectItem>
              <SelectItem value="year">Last Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Real-time KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <Card key={index} className="rounded-2xl border-0 shadow-lg bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{kpi.label}</p>
                  <p className="text-2xl font-bold text-[#0B1A2E]">{kpi.value}</p>
                  <p
                    className={`text-sm flex items-center mt-1 ${
                      kpi.trend === "up" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    <TrendingUp className="w-4 h-4 mr-1" />
                    {kpi.change}
                  </p>
                </div>
                <div className="p-3 bg-[#A88FEF]/10 rounded-2xl">
                  {index === 0 && <Target className="w-6 h-6 text-[#A88FEF]" />}
                  {index === 1 && <Activity className="w-6 h-6 text-[#A88FEF]" />}
                  {index === 2 && <Users className="w-6 h-6 text-[#A88FEF]" />}
                  {index === 3 && <TrendingUp className="w-6 h-6 text-[#A88FEF]" />}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Sales Trends Chart */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Sales Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={salesTrendsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#A88FEF"
                strokeWidth={3}
                dot={{ fill: "#A88FEF", strokeWidth: 2, r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="orders"
                stroke="#0B1A2E"
                strokeWidth={3}
                dot={{ fill: "#0B1A2E", strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Product Performance Heatmap */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Product Performance Heatmap</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={productPerformanceData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis dataKey="product" type="category" stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="performance" fill="#A88FEF" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Performance Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardHeader>
            <CardTitle className="text-[#0B1A2E]">Top Performing Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {productPerformanceData.map((product, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-medium text-[#0B1A2E]">{product.product}</p>
                    <p className="text-sm text-gray-600">{product.sales} sales</p>
                  </div>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                      <div className="bg-[#A88FEF] h-2 rounded-full" style={{ width: `${product.performance}%` }} />
                    </div>
                    <span className="text-sm font-medium text-[#0B1A2E]">{product.performance}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardHeader>
            <CardTitle className="text-[#0B1A2E]">Regional Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { region: "North America", sales: "$45,670", growth: "+12%" },
                { region: "Europe", sales: "$32,450", growth: "+8%" },
                { region: "Asia Pacific", sales: "$28,900", growth: "+15%" },
                { region: "Latin America", sales: "$15,230", growth: "+5%" },
              ].map((region, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-medium text-[#0B1A2E]">{region.region}</p>
                    <p className="text-sm text-gray-600">{region.sales}</p>
                  </div>
                  <span className="text-sm font-medium text-green-600">{region.growth}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
