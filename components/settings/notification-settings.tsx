"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bell, Mail, Smartphone, Monitor, Save } from "lucide-react"

const notificationCategories = [
  {
    category: "Orders & Sales",
    icon: "📦",
    notifications: [
      {
        id: "new-orders",
        label: "New Orders",
        description: "Get notified when new orders are placed",
        email: true,
        push: true,
        desktop: false,
      },
      {
        id: "order-updates",
        label: "Order Status Updates",
        description: "Updates on order processing, shipping, and delivery",
        email: true,
        push: false,
        desktop: true,
      },
      {
        id: "payment-received",
        label: "Payment Received",
        description: "Confirmation when payments are processed",
        email: true,
        push: true,
        desktop: false,
      },
      {
        id: "refund-requests",
        label: "Refund Requests",
        description: "Notifications for refund and return requests",
        email: true,
        push: false,
        desktop: true,
      },
    ],
  },
  {
    category: "Inventory & Products",
    icon: "📊",
    notifications: [
      {
        id: "low-stock",
        label: "Low Stock Alerts",
        description: "Alerts when inventory levels are running low",
        email: true,
        push: true,
        desktop: true,
      },
      {
        id: "out-of-stock",
        label: "Out of Stock",
        description: "Immediate alerts when products go out of stock",
        email: true,
        push: true,
        desktop: true,
      },
      {
        id: "price-changes",
        label: "Price Changes",
        description: "Notifications when product prices are updated",
        email: false,
        push: false,
        desktop: true,
      },
      {
        id: "new-products",
        label: "New Products Added",
        description: "Updates when new products are added to catalog",
        email: false,
        push: false,
        desktop: false,
      },
    ],
  },
  {
    category: "Analytics & Reports",
    icon: "📈",
    notifications: [
      {
        id: "daily-reports",
        label: "Daily Reports",
        description: "Daily summary of sales and performance",
        email: true,
        push: false,
        desktop: false,
      },
      {
        id: "weekly-reports",
        label: "Weekly Reports",
        description: "Comprehensive weekly business reports",
        email: true,
        push: false,
        desktop: false,
      },
      {
        id: "monthly-reports",
        label: "Monthly Reports",
        description: "Monthly analytics and insights",
        email: true,
        push: false,
        desktop: false,
      },
      {
        id: "goal-achievements",
        label: "Goal Achievements",
        description: "Notifications when sales goals are met",
        email: true,
        push: true,
        desktop: true,
      },
    ],
  },
  {
    category: "Security & Account",
    icon: "🔒",
    notifications: [
      {
        id: "login-alerts",
        label: "Login Alerts",
        description: "Notifications for new login attempts",
        email: true,
        push: true,
        desktop: true,
      },
      {
        id: "password-changes",
        label: "Password Changes",
        description: "Alerts when account password is changed",
        email: true,
        push: true,
        desktop: false,
      },
      {
        id: "team-changes",
        label: "Team Changes",
        description: "Updates when team members are added or removed",
        email: true,
        push: false,
        desktop: true,
      },
      {
        id: "billing-updates",
        label: "Billing Updates",
        description: "Notifications about billing and subscription changes",
        email: true,
        push: false,
        desktop: false,
      },
    ],
  },
]

export function NotificationSettings() {
  const [notifications, setNotifications] = useState(notificationCategories)
  const [globalSettings, setGlobalSettings] = useState({
    emailFrequency: "immediate",
    quietHours: true,
    quietStart: "22:00",
    quietEnd: "08:00",
    timezone: "America/New_York",
  })

  const handleNotificationToggle = (
    categoryIndex: number,
    notificationIndex: number,
    type: "email" | "push" | "desktop",
  ) => {
    const updatedNotifications = [...notifications]
    updatedNotifications[categoryIndex].notifications[notificationIndex][type] =
      !updatedNotifications[categoryIndex].notifications[notificationIndex][type]
    setNotifications(updatedNotifications)
  }

  const handleGlobalSettingChange = (setting: string, value: any) => {
    setGlobalSettings((prev) => ({ ...prev, [setting]: value }))
  }

  return (
    <div className="space-y-6">
      {/* Global Notification Settings */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E] flex items-center">
            <Bell className="w-5 h-5 mr-2" />
            Global Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-[#0B1A2E] mb-2 block">Email Frequency</label>
              <Select
                value={globalSettings.emailFrequency}
                onValueChange={(value) => handleGlobalSettingChange("emailFrequency", value)}
              >
                <SelectTrigger className="rounded-2xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="immediate">Immediate</SelectItem>
                  <SelectItem value="hourly">Hourly Digest</SelectItem>
                  <SelectItem value="daily">Daily Digest</SelectItem>
                  <SelectItem value="weekly">Weekly Digest</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-[#0B1A2E] mb-2 block">Timezone</label>
              <Select
                value={globalSettings.timezone}
                onValueChange={(value) => handleGlobalSettingChange("timezone", value)}
              >
                <SelectTrigger className="rounded-2xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="America/New_York">Eastern Time</SelectItem>
                  <SelectItem value="America/Chicago">Central Time</SelectItem>
                  <SelectItem value="America/Denver">Mountain Time</SelectItem>
                  <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                  <SelectItem value="Europe/London">London</SelectItem>
                  <SelectItem value="Europe/Paris">Paris</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
            <div>
              <p className="font-medium text-[#0B1A2E]">Quiet Hours</p>
              <p className="text-sm text-gray-600">Disable notifications during specified hours</p>
            </div>
            <Switch
              checked={globalSettings.quietHours}
              onCheckedChange={(checked) => handleGlobalSettingChange("quietHours", checked)}
            />
          </div>

          {globalSettings.quietHours && (
            <div className="grid grid-cols-2 gap-4 ml-4">
              <div>
                <label className="text-sm font-medium text-[#0B1A2E] mb-1 block">Start Time</label>
                <Select
                  value={globalSettings.quietStart}
                  onValueChange={(value) => handleGlobalSettingChange("quietStart", value)}
                >
                  <SelectTrigger className="rounded-2xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 24 }, (_, i) => {
                      const hour = i.toString().padStart(2, "0")
                      return (
                        <SelectItem key={hour} value={`${hour}:00`}>
                          {hour}:00
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-[#0B1A2E] mb-1 block">End Time</label>
                <Select
                  value={globalSettings.quietEnd}
                  onValueChange={(value) => handleGlobalSettingChange("quietEnd", value)}
                >
                  <SelectTrigger className="rounded-2xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 24 }, (_, i) => {
                      const hour = i.toString().padStart(2, "0")
                      return (
                        <SelectItem key={hour} value={`${hour}:00`}>
                          {hour}:00
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Notification Categories */}
      {notifications.map((category, categoryIndex) => (
        <Card key={category.category} className="rounded-2xl border-0 shadow-lg bg-white">
          <CardHeader>
            <CardTitle className="text-[#0B1A2E] flex items-center">
              <span className="text-2xl mr-3">{category.icon}</span>
              {category.category}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Header Row */}
              <div className="grid grid-cols-12 gap-4 pb-2 border-b border-gray-200">
                <div className="col-span-6">
                  <p className="text-sm font-medium text-gray-600">Notification</p>
                </div>
                <div className="col-span-2 text-center">
                  <div className="flex items-center justify-center">
                    <Mail className="w-4 h-4 mr-1 text-gray-600" />
                    <span className="text-sm font-medium text-gray-600">Email</span>
                  </div>
                </div>
                <div className="col-span-2 text-center">
                  <div className="flex items-center justify-center">
                    <Smartphone className="w-4 h-4 mr-1 text-gray-600" />
                    <span className="text-sm font-medium text-gray-600">Push</span>
                  </div>
                </div>
                <div className="col-span-2 text-center">
                  <div className="flex items-center justify-center">
                    <Monitor className="w-4 h-4 mr-1 text-gray-600" />
                    <span className="text-sm font-medium text-gray-600">Desktop</span>
                  </div>
                </div>
              </div>

              {/* Notification Rows */}
              {category.notifications.map((notification, notificationIndex) => (
                <div key={notification.id} className="grid grid-cols-12 gap-4 items-center py-2">
                  <div className="col-span-6">
                    <p className="font-medium text-[#0B1A2E]">{notification.label}</p>
                    <p className="text-sm text-gray-600">{notification.description}</p>
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <Switch
                      checked={notification.email}
                      onCheckedChange={() => handleNotificationToggle(categoryIndex, notificationIndex, "email")}
                    />
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <Switch
                      checked={notification.push}
                      onCheckedChange={() => handleNotificationToggle(categoryIndex, notificationIndex, "push")}
                    />
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <Switch
                      checked={notification.desktop}
                      onCheckedChange={() => handleNotificationToggle(categoryIndex, notificationIndex, "desktop")}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Save Button */}
      <div className="flex justify-end">
        <Button className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl">
          <Save className="w-4 h-4 mr-2" />
          Save Notification Settings
        </Button>
      </div>
    </div>
  )
}
