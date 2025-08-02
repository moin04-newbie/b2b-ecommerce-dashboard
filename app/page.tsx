"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { DashboardContent } from "@/components/dashboard-content"
import { InventoryContent } from "@/components/inventory-content"
import { AnalyticsContent } from "@/components/analytics-content"
import { SalesOrdersContent } from "@/components/sales-orders-content"
import { B2BEcommerceContent } from "@/components/b2b-ecommerce-content"
import { ProductsContent } from "@/components/products-content"
import { CustomersContent } from "@/components/customers-content"
import { BrowseAppsContent } from "@/components/browse-apps-content"
import { SettingsContent } from "@/components/settings-content"

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("dashboard")

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <DashboardContent />
      case "inventory":
        return <InventoryContent />
      case "analytics":
        return <AnalyticsContent />
      case "sales-orders":
        return <SalesOrdersContent />
      case "b2b-ecommerce":
        return <B2BEcommerceContent />
      case "products":
        return <ProductsContent />
      case "customers":
        return <CustomersContent />
      case "browse-apps":
        return <BrowseAppsContent />
      case "settings":
        return <SettingsContent />
      default:
        return <DashboardContent />
    }
  }

  return (
    <div className="flex h-screen bg-[#FDFDFD]">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex-1 overflow-auto">{renderContent()}</main>
    </div>
  )
}
