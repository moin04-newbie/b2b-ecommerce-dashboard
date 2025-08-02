"use client"

import { useState, useEffect } from "react"
import { ProfileSettings } from "./settings/profile-settings"
import { TeamManagementSettings } from "./settings/team-management-settings"
import { NotificationSettings } from "./settings/notification-settings"
import { AppearanceSettings } from "./settings/appearance-settings"
import { SecuritySettings } from "./settings/security-settings"
import { Card, CardContent } from "@/components/ui/card"
import { User, Bell, Shield, Palette, Users } from "lucide-react"
import { cn } from "@/lib/utils"

const teamMembers = [
  { name: "John Doe", email: "john@company.com", role: "Admin", status: "Active" },
  { name: "Jane Smith", email: "jane@company.com", role: "Manager", status: "Active" },
  { name: "Mike Johnson", email: "mike@company.com", role: "Viewer", status: "Inactive" },
]

const settingsNavigation = [
  { id: "profile", label: "Profile", icon: User, component: ProfileSettings },
  { id: "team", label: "Team Management", icon: Users, component: TeamManagementSettings },
  { id: "notifications", label: "Notifications", icon: Bell, component: NotificationSettings },
  { id: "appearance", label: "Appearance", icon: Palette, component: AppearanceSettings },
  { id: "security", label: "Security", icon: Shield, component: SecuritySettings },
]

export function SettingsContent() {
  const [activeSection, setActiveSection] = useState("profile")
  const [themeMode, setThemeMode] = useState("light")

  useEffect(() => {
    const root = document.documentElement

    if (themeMode === "dark") {
      root.classList.add("dark")
    } else if (themeMode === "light") {
      root.classList.remove("dark")
    } else if (themeMode === "auto") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
      if (mediaQuery.matches) {
        root.classList.add("dark")
      } else {
        root.classList.remove("dark")
      }

      const handleChange = (e: MediaQueryListEvent) => {
        if (e.matches) {
          root.classList.add("dark")
        } else {
          root.classList.remove("dark")
        }
      }

      mediaQuery.addEventListener("change", handleChange)
      return () => mediaQuery.removeEventListener("change", handleChange)
    }
  }, [themeMode])

  const ActiveComponent = settingsNavigation.find((nav) => nav.id === activeSection)?.component || ProfileSettings

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1A2E]">Settings</h1>
          <p className="text-gray-600 mt-1">Manage your account and application preferences</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <Card className="rounded-2xl border-0 shadow-lg bg-white lg:col-span-1">
          <CardContent className="p-6">
            <nav className="space-y-2">
              {settingsNavigation.map((item) => {
                const Icon = item.icon
                const isActive = activeSection === item.id

                return (
                  <div
                    key={item.id}
                    className={cn(
                      "flex items-center p-3 text-sm font-medium rounded-lg cursor-pointer hover:bg-gray-100",
                      isActive && "bg-gray-100",
                    )}
                    onClick={() => setActiveSection(item.id)}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.label}
                  </div>
                )
              })}
            </nav>
          </CardContent>
        </Card>

        {/* Active Section Content */}
        <div className="lg:col-span-3">
          <ActiveComponent themeMode={themeMode} setThemeMode={setThemeMode} />
        </div>
      </div>
    </div>
  )
}
