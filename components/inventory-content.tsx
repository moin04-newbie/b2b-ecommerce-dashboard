"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Upload, Download, Search, Package, TrendingDown } from "lucide-react"
import { useState } from "react"

const inventoryData = [
  {
    id: 1,
    name: "Wireless Headphones",
    sku: "WH-001",
    stock: 45,
    lowStock: 10,
    batch: "B2024-001",
    supplier: "TechCorp",
  },
  { id: 2, name: "Smart Watch", sku: "SW-002", stock: 8, lowStock: 15, batch: "B2024-002", supplier: "WearTech" },
  { id: 3, name: "Laptop Stand", sku: "LS-003", stock: 23, lowStock: 5, batch: "B2024-003", supplier: "OfficeMax" },
  { id: 4, name: "USB-C Hub", sku: "UH-004", stock: 67, lowStock: 20, batch: "B2024-004", supplier: "ConnectPro" },
  {
    id: 5,
    name: "Bluetooth Speaker",
    sku: "BS-005",
    stock: 3,
    lowStock: 12,
    batch: "B2024-005",
    supplier: "AudioTech",
  },
]

export function InventoryContent() {
  const [inventory, setInventory] = useState(inventoryData)
  const [searchTerm, setSearchTerm] = useState("")

  const lowStockItems = inventory.filter((item) => item.stock <= item.lowStock)

  const updateStock = (productId: number, newStock: number) => {
    setInventory(inventory.map((item) => (item.id === productId ? { ...item, stock: newStock } : item)))
  }

  const filteredInventory = inventory.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1A2E]">Inventory Management</h1>
          <p className="text-gray-600 mt-1">Monitor stock levels and manage your inventory</p>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" className="rounded-2xl bg-transparent">
            <Upload className="w-4 h-4 mr-2" />
            Import CSV
          </Button>
          <Button className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-[#0B1A2E]">{inventory.length}</p>
              </div>
              <div className="p-3 bg-[#A88FEF]/10 rounded-2xl">
                <Package className="w-6 h-6 text-[#A88FEF]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Low Stock Alerts</p>
                <p className="text-2xl font-bold text-red-600">{lowStockItems.length}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-2xl">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Stock Value</p>
                <p className="text-2xl font-bold text-[#0B1A2E]">$45,670</p>
              </div>
              <div className="p-3 bg-green-100 rounded-2xl">
                <TrendingDown className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock Alerts */}
      {lowStockItems.length > 0 && (
        <Card className="rounded-2xl border-0 shadow-lg bg-red-50 border-red-200">
          <CardHeader>
            <CardTitle className="text-red-800 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2" />
              Low Stock Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {lowStockItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-white rounded-xl">
                  <div>
                    <p className="font-medium text-[#0B1A2E]">{item.name}</p>
                    <p className="text-sm text-gray-600">SKU: {item.sku}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-red-600 font-bold">{item.stock} units left</p>
                    <p className="text-sm text-gray-600">Min: {item.lowStock}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Inventory Table */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-[#0B1A2E]">Product Stock Levels</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search products..."
                className="pl-10 rounded-2xl"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Product Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">SKU</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Stock</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Batch</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Supplier</th>
                </tr>
              </thead>
              <tbody>
                {filteredInventory.map((item) => (
                  <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-medium text-[#0B1A2E]">{item.name}</td>
                    <td className="py-3 px-4 text-gray-600">{item.sku}</td>
                    <td className="py-3 px-4 text-gray-600">
                      <Input
                        type="number"
                        value={item.stock}
                        onChange={(e) => updateStock(item.id, Number.parseInt(e.target.value))}
                        className="w-20 rounded-xl"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={item.stock <= item.lowStock ? "destructive" : "default"} className="rounded-full">
                        {item.stock <= item.lowStock ? "Low Stock" : "In Stock"}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{item.batch}</td>
                    <td className="py-3 px-4 text-gray-600">{item.supplier}</td>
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
