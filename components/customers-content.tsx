"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Search, Plus, MessageCircle, Mail, Phone } from "lucide-react"
import { useState } from "react"

const customersData = [
  {
    id: 1,
    name: "TechCorp Inc.",
    email: "contact@techcorp.com",
    phone: "+1 (555) 123-4567",
    totalOrders: 156,
    totalSpent: 45670,
    lastOrder: "2024-01-15",
    status: "VIP",
    notes: "Preferred customer with bulk orders",
    tags: ["VIP", "Bulk Buyer", "Tech Industry"],
  },
  {
    id: 2,
    name: "Global Solutions Ltd.",
    email: "orders@globalsolutions.com",
    phone: "+1 (555) 234-5678",
    totalOrders: 89,
    totalSpent: 28450,
    lastOrder: "2024-01-12",
    status: "Regular",
    notes: "Monthly recurring orders",
    tags: ["Regular", "Monthly Orders"],
  },
  {
    id: 3,
    name: "Office Dynamics",
    email: "procurement@officedynamics.com",
    phone: "+1 (555) 345-6789",
    totalOrders: 234,
    totalSpent: 78900,
    lastOrder: "2024-01-18",
    status: "VIP",
    notes: "Large enterprise client",
    tags: ["VIP", "Enterprise", "Office Supplies"],
  },
  {
    id: 4,
    name: "StartupHub",
    email: "hello@startuphub.com",
    phone: "+1 (555) 456-7890",
    totalOrders: 34,
    totalSpent: 12340,
    lastOrder: "2024-01-10",
    status: "New",
    notes: "New customer, potential for growth",
    tags: ["New", "Startup", "Growth Potential"],
  },
  {
    id: 5,
    name: "Enterprise Co.",
    email: "purchasing@enterprise.co",
    phone: "+1 (555) 567-8901",
    totalOrders: 67,
    totalSpent: 34560,
    lastOrder: "2024-01-14",
    status: "Regular",
    notes: "Quarterly bulk purchases",
    tags: ["Regular", "Quarterly Orders"],
  },
]

const recentCommunications = [
  {
    customer: "TechCorp Inc.",
    type: "Email",
    subject: "Bulk order inquiry",
    date: "2024-01-18",
    status: "Responded",
  },
  {
    customer: "Global Solutions Ltd.",
    type: "Phone",
    subject: "Order status update",
    date: "2024-01-17",
    status: "Pending",
  },
  {
    customer: "Office Dynamics",
    type: "Email",
    subject: "New product catalog request",
    date: "2024-01-16",
    status: "Responded",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "VIP":
      return "bg-purple-100 text-purple-800"
    case "Regular":
      return "bg-blue-100 text-blue-800"
    case "New":
      return "bg-green-100 text-green-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function CustomersContent() {
  const [customers, setCustomers] = useState(customersData)
  const [searchTerm, setSearchTerm] = useState("")
  const [newCustomer, setNewCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    notes: "",
    tags: [],
  })
  const [newNote, setNewNote] = useState({
    customerEmail: "",
    note: "",
  })
  const [showAddForm, setShowAddForm] = useState(false)

  const addCustomer = () => {
    if (newCustomer.name && newCustomer.email) {
      const customer = {
        id: customers.length + 1,
        name: newCustomer.name,
        email: newCustomer.email,
        phone: newCustomer.phone,
        totalOrders: 0,
        totalSpent: 0,
        lastOrder: "Never",
        status: "New",
        notes: newCustomer.notes,
        tags: ["New", ...newCustomer.tags],
      }
      setCustomers([...customers, customer])
      setNewCustomer({ name: "", email: "", phone: "", notes: "", tags: [] })
      setShowAddForm(false)
    }
  }

  const addNote = () => {
    if (newNote.customerEmail && newNote.note) {
      setCustomers(
        customers.map((customer) =>
          customer.email === newNote.customerEmail
            ? { ...customer, notes: customer.notes + "\n" + newNote.note }
            : customer,
        ),
      )
      setNewNote({ customerEmail: "", note: "" })
    }
  }

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1A2E]">Customers</h1>
          <p className="text-gray-600 mt-1">Manage customer relationships and communications</p>
        </div>
        <Button className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl" onClick={() => setShowAddForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Customer
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0B1A2E]">{customers.length}</p>
              <p className="text-sm text-gray-600 mt-1">Total Customers</p>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">{customers.filter((c) => c.status === "VIP").length}</p>
              <p className="text-sm text-gray-600 mt-1">VIP Customers</p>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{customers.filter((c) => c.status === "New").length}</p>
              <p className="text-sm text-gray-600 mt-1">New Customers</p>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0B1A2E]">
                ${customers.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString()}
              </p>
              <p className="text-sm text-gray-600 mt-1">Total Revenue</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search customers..."
              className="pl-10 rounded-2xl"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Customer List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCustomers.map((customer) => (
          <Card key={customer.id} className="rounded-2xl border-0 shadow-lg bg-white hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-[#0B1A2E] mb-1">{customer.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Mail className="w-4 h-4 mr-1" />
                      {customer.email}
                    </div>
                    <div className="flex items-center">
                      <Phone className="w-4 h-4 mr-1" />
                      {customer.phone}
                    </div>
                  </div>
                </div>
                <Badge className={`rounded-full ${getStatusColor(customer.status)}`}>{customer.status}</Badge>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-lg font-bold text-[#0B1A2E]">{customer.totalOrders}</p>
                  <p className="text-xs text-gray-600">Total Orders</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-[#0B1A2E]">${customer.totalSpent.toLocaleString()}</p>
                  <p className="text-xs text-gray-600">Total Spent</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-[#0B1A2E]">{customer.lastOrder}</p>
                  <p className="text-xs text-gray-600">Last Order</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Notes:</p>
                <p className="text-sm text-[#0B1A2E] bg-gray-50 p-2 rounded-xl">{customer.notes}</p>
              </div>

              <div className="flex flex-wrap gap-1 mb-4">
                {customer.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="text-xs rounded-full">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 rounded-xl bg-transparent">
                  <MessageCircle className="w-4 h-4 mr-1" />
                  Contact
                </Button>
                <Button variant="outline" size="sm" className="flex-1 rounded-xl bg-transparent">
                  View Orders
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {showAddForm && (
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardHeader>
            <CardTitle className="text-[#0B1A2E]">Add New Customer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                placeholder="Customer Name"
                value={newCustomer.name}
                onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                className="rounded-2xl"
              />
              <Input
                placeholder="Email Address"
                type="email"
                value={newCustomer.email}
                onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                className="rounded-2xl"
              />
              <Input
                placeholder="Phone Number"
                value={newCustomer.phone}
                onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                className="rounded-2xl"
              />
            </div>
            <Textarea
              placeholder="Customer notes..."
              value={newCustomer.notes}
              onChange={(e) => setNewCustomer({ ...newCustomer, notes: e.target.value })}
              className="rounded-2xl"
            />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowAddForm(false)} className="rounded-2xl bg-transparent">
                Cancel
              </Button>
              <Button onClick={addCustomer} className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl">
                Add Customer
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Communication History */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Recent Communications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentCommunications.map((comm, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-[#A88FEF] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-[#A88FEF]/10 rounded-xl">
                    {comm.type === "Email" ? (
                      <Mail className="w-4 h-4 text-[#A88FEF]" />
                    ) : (
                      <Phone className="w-4 h-4 text-[#A88FEF]" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-[#0B1A2E]">{comm.customer}</p>
                    <p className="text-sm text-gray-600">{comm.subject}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">{comm.date}</p>
                  <Badge
                    className={`rounded-full text-xs ${
                      comm.status === "Responded" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {comm.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Note Section */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Add Customer Note</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Input
              placeholder="Customer name or email"
              className="rounded-2xl"
              value={newNote.customerEmail}
              onChange={(e) => setNewNote({ ...newNote, customerEmail: e.target.value })}
            />
            <Textarea
              placeholder="Add a note about this customer..."
              className="rounded-2xl min-h-[100px]"
              value={newNote.note}
              onChange={(e) => setNewNote({ ...newNote, note: e.target.value })}
            />
            <Button onClick={addNote} className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl">
              Save Note
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
