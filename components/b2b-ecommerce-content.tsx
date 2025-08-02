"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, FileText, CheckCircle } from "lucide-react"
import { useState } from "react"

const wholesalePricing = [
  { tier: "Bronze", minOrder: 50, discount: "5%", customers: 45 },
  { tier: "Silver", minOrder: 100, discount: "10%", customers: 28 },
  { tier: "Gold", minOrder: 250, discount: "15%", customers: 15 },
  { tier: "Platinum", minOrder: 500, discount: "20%", customers: 8 },
]

const partnersData = [
  { name: "TechCorp Inc.", tier: "Gold", orders: 156, revenue: "$45,670", status: "Active" },
  { name: "Global Solutions", tier: "Silver", orders: 89, revenue: "$28,450", status: "Active" },
  { name: "Office Dynamics", tier: "Platinum", orders: 234, revenue: "$78,900", status: "Active" },
  { name: "StartupHub", tier: "Bronze", orders: 34, revenue: "$12,340", status: "Pending" },
]

const quotationsData = [
  {
    id: "QUO-001",
    company: "NewTech Ltd.",
    product: "Wireless Headphones",
    quantity: 200,
    value: "$9,800",
    status: "Pending",
  },
  {
    id: "QUO-002",
    company: "Enterprise Co.",
    product: "Smart Watch",
    quantity: 150,
    value: "$11,250",
    status: "Approved",
  },
  {
    id: "QUO-003",
    company: "Business Hub",
    product: "Laptop Stand",
    quantity: 300,
    value: "$9,600",
    status: "Under Review",
  },
]

const approvalsData = [
  { id: "APP-001", order: "ORD-156", company: "TechCorp Inc.", amount: "$15,670", status: "Pending", priority: "High" },
  {
    id: "APP-002",
    order: "ORD-157",
    company: "Global Solutions",
    amount: "$8,450",
    status: "Approved",
    priority: "Medium",
  },
  {
    id: "APP-003",
    order: "ORD-158",
    company: "Office Dynamics",
    amount: "$22,890",
    status: "Pending",
    priority: "High",
  },
]

export function B2BEcommerceContent() {
  const [partners, setPartners] = useState(partnersData)
  const [quotations, setQuotations] = useState(quotationsData)
  const [approvals, setApprovals] = useState(approvalsData)

  const approveQuotation = (quoteId: string) => {
    setQuotations(quotations.map((quote) => (quote.id === quoteId ? { ...quote, status: "Approved" } : quote)))
  }

  const approveOrder = (approvalId: string) => {
    setApprovals(
      approvals.map((approval) => (approval.id === approvalId ? { ...approval, status: "Approved" } : approval)),
    )
  }

  const rejectOrder = (approvalId: string) => {
    setApprovals(
      approvals.map((approval) => (approval.id === approvalId ? { ...approval, status: "Rejected" } : approval)),
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1A2E]">B2B Ecommerce</h1>
          <p className="text-gray-600 mt-1">Manage wholesale operations and partner relationships</p>
        </div>
        <Button className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl">Add New Partner</Button>
      </div>

      {/* Wholesale Pricing Modules */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Wholesale Pricing Tiers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {wholesalePricing.map((tier, index) => (
              <div
                key={index}
                className="p-6 border-2 border-gray-200 rounded-2xl hover:border-[#A88FEF] transition-colors"
              >
                <div className="text-center">
                  <h3 className="text-lg font-bold text-[#0B1A2E] mb-2">{tier.tier}</h3>
                  <p className="text-3xl font-bold text-[#A88FEF] mb-2">{tier.discount}</p>
                  <p className="text-sm text-gray-600 mb-4">Min Order: {tier.minOrder} units</p>
                  <div className="flex items-center justify-center text-sm text-gray-600">
                    <Users className="w-4 h-4 mr-1" />
                    {tier.customers} customers
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Partner Management */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Partner Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Partner Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Tier</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Total Orders</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Revenue</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {partners.map((partner, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-medium text-[#0B1A2E]">{partner.name}</td>
                    <td className="py-3 px-4">
                      <Badge className="rounded-full bg-[#A88FEF]/10 text-[#A88FEF]">{partner.tier}</Badge>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{partner.orders}</td>
                    <td className="py-3 px-4 font-medium text-[#0B1A2E]">{partner.revenue}</td>
                    <td className="py-3 px-4">
                      <Badge
                        className={`rounded-full ${
                          partner.status === "Active" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {partner.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Button variant="ghost" size="sm" className="rounded-xl">
                        View Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quotation Requests & Order Approvals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quotation Requests */}
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-[#0B1A2E] flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Quotation Requests
              </CardTitle>
              <Badge className="bg-[#A88FEF]/10 text-[#A88FEF] rounded-full">
                {quotations.filter((q) => q.status === "Pending").length} Pending
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {quotations.map((quote, index) => (
                <div
                  key={index}
                  className="p-4 border border-gray-200 rounded-xl hover:border-[#A88FEF] transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-[#0B1A2E]">{quote.id}</h3>
                    <Badge
                      className={`rounded-full ${
                        quote.status === "Pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : quote.status === "Approved"
                            ? "bg-green-100 text-green-800"
                            : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {quote.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{quote.company}</p>
                  <p className="text-sm text-gray-600 mb-2">
                    {quote.product} × {quote.quantity}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[#0B1A2E]">{quote.value}</span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="rounded-xl bg-transparent">
                        View
                      </Button>
                      {quote.status === "Pending" && (
                        <Button
                          size="sm"
                          className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-xl"
                          onClick={() => approveQuotation(quote.id)}
                        >
                          Approve
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Order Approval System */}
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-[#0B1A2E] flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                Order Approvals
              </CardTitle>
              <Badge className="bg-red-100 text-red-800 rounded-full">
                {approvals.filter((a) => a.status === "Pending").length} Pending
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {approvals.map((approval, index) => (
                <div
                  key={index}
                  className="p-4 border border-gray-200 rounded-xl hover:border-[#A88FEF] transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-[#0B1A2E]">{approval.order}</h3>
                    <div className="flex items-center gap-2">
                      <Badge
                        className={`rounded-full ${
                          approval.priority === "High" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {approval.priority}
                      </Badge>
                      <Badge
                        className={`rounded-full ${
                          approval.status === "Pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {approval.status}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{approval.company}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[#0B1A2E]">{approval.amount}</span>
                    <div className="flex gap-2">
                      {approval.status === "Pending" && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            className="rounded-xl bg-transparent"
                            onClick={() => rejectOrder(approval.id)}
                          >
                            Reject
                          </Button>
                          <Button
                            size="sm"
                            className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-xl"
                            onClick={() => approveOrder(approval.id)}
                          >
                            Approve
                          </Button>
                        </>
                      )}
                      {approval.status === "Approved" && (
                        <div className="flex items-center text-green-600">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          <span className="text-sm">Approved</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
