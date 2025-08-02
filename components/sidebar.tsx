"use client"

import {
  LayoutDashboard,
  Package,
  BarChart3,
  ShoppingCart,
  Store,
  Box,
  Users,
  Grid3X3,
  Settings,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "sales-orders", label: "Sales Orders", icon: ShoppingCart },
  { id: "b2b-ecommerce", label: "B2B Ecommerce", icon: Store },
  { id: "products", label: "Products", icon: Box },
  { id: "customers", label: "Customers", icon: Users },
  { id: "browse-apps", label: "Browse Apps", icon: Grid3X3 },
  { id: "settings", label: "Settings", icon: Settings },
]

export function Sidebar({ activeSection, setActiveSection }: SidebarProps) {
  return (
    <div className="w-64 bg-[#0B1A2E] text-white flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-xl font-bold">Propay</h1>
        <p className="text-sm text-gray-400 mt-1">Analytics Dashboard</p>
      </div>

      <nav className="flex-1 p-4 my-[-8px]">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id

            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveSection(item.id)}
                  className={cn(
                    "flex items-center px-4 py-3 text-left transition-all duration-200 group text-slate-600 bg-black flex-row my-1 w-full rounded-md gap-0 mx-0",
                    isActive ? "bg-[#A88FEF] text-white shadow-lg" : "text-gray-300 hover:bg-gray-700 hover:text-white",
                  )}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  <span className="flex-1">{item.label}</span>
                  {isActive && <ChevronRight className="w-4 h-4" />}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
