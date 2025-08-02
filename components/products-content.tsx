"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Search, Plus, Edit, Trash2, Upload, Eye, Save, X } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

const productsData = [
  {
    id: 1,
    name: "Wireless Headphones",
    sku: "WH-001",
    category: "Electronics",
    price: 49.99,
    cost: 32.5,
    stock: 45,
    supplier: "TechCorp",
    tags: ["Audio", "Wireless", "Premium"],
    image: "/headph.jpg",
    variants: ["Black", "White", "Silver"],
    description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
    specifications: {
      brand: "TechCorp",
      model: "WH-001",
      color: "Multiple",
      weight: "250g",
      batteryLife: "30 hours",
      connectivity: "Bluetooth 5.0",
    },
    status: "Active",
    createdDate: "2024-01-15",
    lastUpdated: "2024-01-20",
  },
  {
    id: 2,
    name: "Smart Watch",
    sku: "SW-002",
    category: "Wearables",
    price: 199.99,
    cost: 125.0,
    stock: 23,
    supplier: "WearTech",
    tags: ["Smart", "Fitness", "Premium"],
    image: "/smartwatch.jpg",
    variants: ["Black", "Silver", "Rose Gold"],
    description: "Advanced smartwatch with health monitoring, GPS, and 7-day battery life.",
    specifications: {
      brand: "WearTech",
      model: "SW-002",
      display: "1.4 inch AMOLED",
      waterRating: "5ATM",
      batteryLife: "7 days",
      sensors: "Heart Rate, GPS, Accelerometer",
    },
    status: "Active",
    createdDate: "2024-01-10",
    lastUpdated: "2024-01-18",
  },
  {
    id: 3,
    name: "Laptop Stand",
    sku: "LS-003",
    category: "Accessories",
    price: 29.99,
    cost: 18.5,
    stock: 67,
    supplier: "OfficeMax",
    tags: ["Office", "Ergonomic", "Adjustable"],
    image: "/stand.jpg",
    variants: ["Aluminum", "Plastic"],
    description: "Adjustable laptop stand for improved ergonomics and better airflow.",
    specifications: {
      brand: "OfficeMax",
      material: "Aluminum Alloy",
      adjustableHeight: "6 levels",
      compatibility: "11-17 inch laptops",
      weight: "1.2kg",
      foldable: "Yes",
    },
    status: "Active",
    createdDate: "2024-01-05",
    lastUpdated: "2024-01-15",
  },
  {
    id: 4,
    name: "USB-C Hub",
    sku: "UH-004",
    category: "Accessories",
    price: 39.99,
    cost: 24.0,
    stock: 89,
    supplier: "ConnectPro",
    tags: ["USB", "Hub", "Connectivity"],
    image: "/usb.jpg",
    variants: ["Space Gray", "Silver"],
    description: "7-in-1 USB-C hub with HDMI, USB 3.0, SD card reader, and power delivery.",
    specifications: {
      brand: "ConnectPro",
      ports: "7-in-1",
      hdmiOutput: "4K@60Hz",
      usbPorts: "3x USB 3.0",
      powerDelivery: "100W",
      compatibility: "USB-C devices",
    },
    status: "Active",
    createdDate: "2024-01-12",
    lastUpdated: "2024-01-19",
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    sku: "BS-005",
    category: "Audio",
    price: 79.99,
    cost: 48.0,
    stock: 34,
    supplier: "AudioTech",
    tags: ["Audio", "Portable", "Waterproof"],
    image: "/bluetooth.jpg",
    variants: ["Black", "Blue", "Red"],
    description: "Portable waterproof Bluetooth speaker with 360-degree sound and 20-hour battery.",
    specifications: {
      brand: "AudioTech",
      power: "20W",
      batteryLife: "20 hours",
      waterRating: "IPX7",
      connectivity: "Bluetooth 5.0",
      range: "30 meters",
    },
    status: "Active",
    createdDate: "2024-01-08",
    lastUpdated: "2024-01-16",
  },
]

const categories = ["All", "Electronics", "Wearables", "Accessories", "Audio"]

export function ProductsContent() {
  const [products, setProducts] = useState(productsData)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("name")
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [editingProduct, setEditingProduct] = useState<any>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: "",
    sku: "",
    category: "",
    price: "",
    cost: "",
    stock: "",
    supplier: "",
    description: "",
    tags: [] as string[],
    variants: [] as string[],
    specifications: {} as any,
  })

  const addProduct = () => {
    if (newProduct.name && newProduct.sku && newProduct.price) {
      const product = {
        id: Date.now(),
        name: newProduct.name,
        sku: newProduct.sku,
        category: newProduct.category,
        price: Number.parseFloat(newProduct.price),
        cost: Number.parseFloat(newProduct.cost) || 0,
        stock: Number.parseInt(newProduct.stock) || 0,
        supplier: newProduct.supplier,
        description: newProduct.description,
        tags: newProduct.tags,
        variants: newProduct.variants,
        specifications: newProduct.specifications,
        image: "/placeholder.svg?height=100&width=100",
        status: "Active",
        createdDate: new Date().toISOString().split("T")[0],
        lastUpdated: new Date().toISOString().split("T")[0],
        
      }
      setProducts([...products, product])
      setNewProduct({
        name: "",
        sku: "",
        category: "",
        price: "",
        cost: "",
        stock: "",
        supplier: "",
        description: "",
        tags: [],
        variants: [],
        specifications: {},
      })
      setShowAddForm(false)
    }
  }

  const updateProduct = (updatedProduct: any) => {
    setProducts(
      products.map((p) =>
        p.id === updatedProduct.id ? { ...updatedProduct, lastUpdated: new Date().toISOString().split("T")[0] } : p,
      ),
    )
    setEditingProduct(null)
  }

  const deleteProduct = (productId: number) => {
    setProducts(products.filter((p) => p.id !== productId))
  }

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "all" || product.category.toLowerCase() === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price":
          return a.price - b.price
        case "stock":
          return a.stock - b.stock
        case "category":
          return a.category.localeCompare(b.category)
        default:
          return a.name.localeCompare(b.name)
      }
    })

  const ProductDetailModal = ({ product, onClose }: { product: any; onClose: () => void }) => (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl">
      <DialogHeader>
        <DialogTitle className="text-2xl font-bold text-[#0B1A2E]">{product.name}</DialogTitle>
      </DialogHeader>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={400}
            height={300}
            className="w-full h-64 object-cover rounded-xl mb-4"
          />
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-[#0B1A2E] mb-2">Product Information</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-600">SKU:</span>
                  <span className="ml-2 font-medium">{product.sku}</span>
                </div>
                <div>
                  <span className="text-gray-600">Category:</span>
                  <span className="ml-2 font-medium">{product.category}</span>
                </div>
                <div>
                  <span className="text-gray-600">Price:</span>
                  <span className="ml-2 font-medium">${product.price}</span>
                </div>
                <div>
                  <span className="text-gray-600">Cost:</span>
                  <span className="ml-2 font-medium">${product.cost}</span>
                </div>
                <div>
                  <span className="text-gray-600">Stock:</span>
                  <span className="ml-2 font-medium">{product.stock} units</span>
                </div>
                <div>
                  <span className="text-gray-600">Supplier:</span>
                  <span className="ml-2 font-medium">{product.supplier}</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-[#0B1A2E] mb-2">Variants</h3>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant: string, index: number) => (
                  <Badge key={index} variant="secondary" className="rounded-full">
                    {variant}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-[#0B1A2E] mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag: string, index: number) => (
                  <Badge key={index} className="bg-[#A88FEF]/10 text-[#A88FEF] rounded-full">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-[#0B1A2E] mb-2">Description</h3>
            <p className="text-gray-600 text-sm">{product.description}</p>
          </div>
          <div>
            <h3 className="font-semibold text-[#0B1A2E] mb-2">Specifications</h3>
            <div className="space-y-2">
              {Object.entries(product.specifications).map(([key, value]: [string, any]) => (
                <div key={key} className="flex justify-between text-sm">
                  <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, " $1")}:</span>
                  <span className="font-medium">{String(value)}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-[#0B1A2E] mb-2">Product Status</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <Badge className="bg-green-100 text-green-800 rounded-full">{product.status}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Created:</span>
                <span className="font-medium">{product.createdDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Last Updated:</span>
                <span className="font-medium">{product.lastUpdated}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2 pt-4">
            <Button
              onClick={() => {
                setEditingProduct(product)
                onClose()
              }}
              className="flex-1 bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-xl"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Product
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                deleteProduct(product.id)
                onClose()
              }}
              className="rounded-xl text-red-600 hover:text-red-700 bg-transparent"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </DialogContent>
  )

  const ProductEditModal = ({ product, onSave, onClose }: { product: any; onSave: (product: any) => void; onClose: () => void }) => {
    const [editData, setEditData] = useState({ ...product })

    const handleSave = () => {
      onSave(editData)
    }

    return (
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#0B1A2E]">Edit Product</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                value={editData.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                className="rounded-2xl mt-1"
              />
            </div>
            <div>
              <Label htmlFor="sku">SKU</Label>
              <Input
                id="sku"
                value={editData.sku}
                onChange={(e) => setEditData({ ...editData, sku: e.target.value })}
                className="rounded-2xl mt-1"
              />
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <Select
                value={editData.category}
                onValueChange={(value) => setEditData({ ...editData, category: value })}
              >
                <SelectTrigger className="rounded-2xl mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.slice(1).map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="supplier">Supplier</Label>
              <Input
                id="supplier"
                value={editData.supplier}
                onChange={(e) => setEditData({ ...editData, supplier: e.target.value })}
                className="rounded-2xl mt-1"
              />
            </div>
            <div>
              <Label htmlFor="price">Price ($)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={editData.price}
                onChange={(e) => setEditData({ ...editData, price: Number.parseFloat(e.target.value) })}
                className="rounded-2xl mt-1"
              />
            </div>
            <div>
              <Label htmlFor="cost">Cost ($)</Label>
              <Input
                id="cost"
                type="number"
                step="0.01"
                value={editData.cost}
                onChange={(e) => setEditData({ ...editData, cost: Number.parseFloat(e.target.value) })}
                className="rounded-2xl mt-1"
              />
            </div>
            <div>
              <Label htmlFor="stock">Stock Quantity</Label>
              <Input
                id="stock"
                type="number"
                value={editData.stock}
                onChange={(e) => setEditData({ ...editData, stock: Number.parseInt(e.target.value) })}
                className="rounded-2xl mt-1"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Input
              placeholder="Tags (comma separated)"
              className="rounded-2xl"
              value={editData.tags.join(", ")}
              onChange={(e) => setEditData({ ...editData, tags: e.target.value.split(", ").filter(Boolean) })}
            />
            <Input
              placeholder="Variants (comma separated)"
              className="rounded-2xl"
              value={editData.variants.join(", ")}
              onChange={(e) => setEditData({ ...editData, variants: e.target.value.split(", ").filter(Boolean) })}
            />
          </div>
          <Textarea
            placeholder="Product description..."
            className="rounded-2xl mb-4"
            value={editData.description}
            onChange={(e) => setEditData({ ...editData, description: e.target.value })}
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose} className="rounded-2xl bg-transparent">
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1A2E]">Products</h1>
          <p className="text-gray-600 mt-1">Manage your product catalog and inventory</p>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" className="rounded-2xl bg-transparent">
            <Upload className="w-4 h-4 mr-2" />
            Import
          </Button>
          <Button className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl" onClick={() => setShowAddForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0B1A2E]">{products.length}</p>
              <p className="text-sm text-gray-600 mt-1">Total Products</p>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0B1A2E]">{categories.length - 1}</p>
              <p className="text-sm text-gray-600 mt-1">Categories</p>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0B1A2E]">{products.filter((p) => p.stock < 30).length}</p>
              <p className="text-sm text-gray-600 mt-1">Low Stock</p>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0B1A2E]">
                ${products.reduce((sum, p) => sum + p.price * p.stock, 0).toLocaleString()}
              </p>
              <p className="text-sm text-gray-600 mt-1">Total Value</p>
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
                placeholder="Search products..."
                className="pl-10 rounded-2xl"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-40 rounded-2xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category.toLowerCase()}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40 rounded-2xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Sort by Name</SelectItem>
                <SelectItem value="price">Sort by Price</SelectItem>
                <SelectItem value="stock">Sort by Stock</SelectItem>
                <SelectItem value="category">Sort by Category</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="rounded-2xl border-0 shadow-lg bg-white hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="relative mb-4">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  width={200}
                  height={150}
                  className="w-full h-32 object-cover rounded-xl"
                />
                <Badge className="absolute top-2 right-2 bg-[#A88FEF]/10 text-[#A88FEF] rounded-full">
                  {product.category}
                </Badge>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-[#0B1A2E] mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-600">SKU: {product.sku}</p>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-lg font-bold text-[#0B1A2E]">${product.price}</p>
                    <p className="text-sm text-gray-600">Cost: ${product.cost}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-[#0B1A2E]">{product.stock} units</p>
                    <p className="text-xs text-gray-600">{product.supplier}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {product.tags.slice(0, 2).map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs rounded-full">
                      {tag}
                    </Badge>
                  ))}
                  {product.tags.length > 2 && (
                    <Badge variant="secondary" className="text-xs rounded-full">
                      +{product.tags.length - 2}
                    </Badge>
                  )}
                </div>

                <div className="flex gap-2 pt-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="flex-1 rounded-xl bg-transparent">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                    </DialogTrigger>
                    <ProductDetailModal product={product} onClose={() => setSelectedProduct(null)} />
                  </Dialog>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl bg-transparent"
                    onClick={() => setEditingProduct(product)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl text-red-600 hover:text-red-700 bg-transparent"
                    onClick={() => deleteProduct(product.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Product Form */}
      {showAddForm && (
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardHeader>
            <CardTitle className="text-[#0B1A2E]">Add New Product</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <Input
                placeholder="Product Name"
                className="rounded-2xl"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              />
              <Input
                placeholder="SKU"
                className="rounded-2xl"
                value={newProduct.sku}
                onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
              />
              <Select
                value={newProduct.category}
                onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}
              >
                <SelectTrigger className="rounded-2xl">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.slice(1).map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                placeholder="Price"
                type="number"
                step="0.01"
                className="rounded-2xl"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              />
              <Input
                placeholder="Cost"
                type="number"
                step="0.01"
                className="rounded-2xl"
                value={newProduct.cost}
                onChange={(e) => setNewProduct({ ...newProduct, cost: e.target.value })}
              />
              <Input
                placeholder="Stock Quantity"
                type="number"
                className="rounded-2xl"
                value={newProduct.stock}
                onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <Input
                placeholder="Supplier"
                className="rounded-2xl"
                value={newProduct.supplier}
                onChange={(e) => setNewProduct({ ...newProduct, supplier: e.target.value })}
              />
              <Input
                placeholder="Tags (comma separated)"
                className="rounded-2xl"
                value={newProduct.tags.join(", ")}
                onChange={(e) => setNewProduct({ ...newProduct, tags: e.target.value.split(", ").filter(Boolean) })}
              />
            </div>
            <Textarea
              placeholder="Product description..."
              className="rounded-2xl mb-4"
              value={newProduct.description}
              onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
            />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowAddForm(false)} className="rounded-2xl bg-transparent">
                Cancel
              </Button>
              <Button onClick={addProduct} className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl">
                Add Product
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Edit Product Modal */}
      {editingProduct && (
        <Dialog open={!!editingProduct} onOpenChange={() => setEditingProduct(null)}>
          <ProductEditModal product={editingProduct} onSave={updateProduct} onClose={() => setEditingProduct(null)} />
        </Dialog>
      )}
    </div>
  )
}
