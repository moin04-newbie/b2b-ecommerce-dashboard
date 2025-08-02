"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, ExternalLink, Zap, CreditCard, Mail, BarChart3, Truck, Users } from "lucide-react"

const integrations = [
  {
    name: "Stripe",
    category: "Payments",
    description: "Accept payments online with Stripe's powerful payment processing platform",
    icon: CreditCard,
    status: "Available",
    pricing: "2.9% + 30¢ per transaction",
    features: ["Credit Cards", "Bank Transfers", "International Payments", "Subscriptions"],
  },
  {
    name: "Zapier",
    category: "Automation",
    description: "Connect your apps and automate workflows with 5000+ integrations",
    icon: Zap,
    status: "Available",
    pricing: "Free - $599/month",
    features: ["Workflow Automation", "5000+ Apps", "Multi-step Zaps", "Custom Logic"],
  },
  {
    name: "Zoho CRM",
    category: "CRM",
    description: "Manage customer relationships and sales pipeline effectively",
    icon: Users,
    status: "Available",
    pricing: "$12 - $45/user/month",
    features: ["Contact Management", "Sales Pipeline", "Email Integration", "Reports"],
  },
  {
    name: "Mailchimp",
    category: "Marketing",
    description: "Email marketing platform for growing your business",
    icon: Mail,
    status: "Available",
    pricing: "Free - $299/month",
    features: ["Email Campaigns", "Automation", "Analytics", "Landing Pages"],
  },
  {
    name: "Google Analytics",
    category: "Analytics",
    description: "Track and analyze your website traffic and user behavior",
    icon: BarChart3,
    status: "Connected",
    pricing: "Free",
    features: ["Traffic Analysis", "User Behavior", "Conversion Tracking", "Custom Reports"],
  },
  {
    name: "ShipStation",
    category: "Shipping",
    description: "Streamline your shipping process with multiple carrier integrations",
    icon: Truck,
    status: "Available",
    pricing: "$9 - $159/month",
    features: ["Multi-carrier Shipping", "Label Printing", "Order Management", "Tracking"],
  },
]

const categories = ["All", "Payments", "Automation", "CRM", "Marketing", "Analytics", "Shipping"]

export function BrowseAppsContent() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1A2E]">Browse Apps</h1>
          <p className="text-gray-600 mt-1">Extend your dashboard with powerful third-party integrations</p>
        </div>
        <Button className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl">Request Integration</Button>
      </div>

      {/* Search and Filter */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input placeholder="Search integrations..." className="pl-10 rounded-2xl" />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button key={category} variant="outline" size="sm" className="rounded-2xl bg-transparent">
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Connected Apps */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Connected Apps</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {integrations
              .filter((app) => app.status === "Connected")
              .map((app, index) => {
                const Icon = app.icon
                return (
                  <div key={index} className="p-4 border-2 border-green-200 bg-green-50 rounded-2xl">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white rounded-xl">
                          <Icon className="w-6 h-6 text-[#A88FEF]" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-[#0B1A2E]">{app.name}</h3>
                          <Badge className="bg-green-100 text-green-800 rounded-full text-xs">{app.status}</Badge>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{app.description}</p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1 rounded-xl bg-transparent">
                        Configure
                      </Button>
                      <Button size="sm" variant="outline" className="rounded-xl text-red-600 bg-transparent">
                        Disconnect
                      </Button>
                    </div>
                  </div>
                )
              })}
          </div>
        </CardContent>
      </Card>

      {/* Available Integrations */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Available Integrations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {integrations
              .filter((app) => app.status === "Available")
              .map((app, index) => {
                const Icon = app.icon
                return (
                  <div
                    key={index}
                    className="p-6 border border-gray-200 rounded-2xl hover:border-[#A88FEF] transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-3 bg-[#A88FEF]/10 rounded-2xl">
                        <Icon className="w-6 h-6 text-[#A88FEF]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#0B1A2E]">{app.name}</h3>
                        <Badge variant="secondary" className="rounded-full text-xs">
                          {app.category}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-4">{app.description}</p>

                    <div className="mb-4">
                      <p className="text-sm font-medium text-[#0B1A2E] mb-2">Pricing:</p>
                      <p className="text-sm text-gray-600">{app.pricing}</p>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm font-medium text-[#0B1A2E] mb-2">Key Features:</p>
                      <div className="flex flex-wrap gap-1">
                        {app.features.slice(0, 2).map((feature, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs rounded-full">
                            {feature}
                          </Badge>
                        ))}
                        {app.features.length > 2 && (
                          <Badge variant="secondary" className="text-xs rounded-full">
                            +{app.features.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1 bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-xl">
                        Connect
                      </Button>
                      <Button size="sm" variant="outline" className="rounded-xl bg-transparent">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                )
              })}
          </div>
        </CardContent>
      </Card>

      {/* API Documentation */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Custom Integrations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <div className="p-4 bg-[#A88FEF]/10 rounded-2xl inline-block mb-4">
              <ExternalLink className="w-8 h-8 text-[#A88FEF]" />
            </div>
            <h3 className="text-lg font-semibold text-[#0B1A2E] mb-2">Build Custom Integrations</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Use our REST API to build custom integrations with your existing tools and workflows.
            </p>
            <div className="flex justify-center gap-4">
              <Button variant="outline" className="rounded-2xl bg-transparent">
                View API Docs
              </Button>
              <Button className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl">Get API Key</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
