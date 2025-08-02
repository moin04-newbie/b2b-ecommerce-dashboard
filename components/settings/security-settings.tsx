"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Shield, Key, Smartphone, AlertTriangle, CheckCircle, Eye, EyeOff, Save } from "lucide-react"

const loginSessions = [
  {
    id: 1,
    device: "MacBook Pro",
    browser: "Chrome 120.0",
    location: "New York, NY",
    ip: "192.168.1.100",
    lastActive: "2 minutes ago",
    current: true,
  },
  {
    id: 2,
    device: "iPhone 15 Pro",
    browser: "Safari Mobile",
    location: "New York, NY",
    ip: "192.168.1.101",
    lastActive: "1 hour ago",
    current: false,
  },
  {
    id: 3,
    device: "Windows PC",
    browser: "Edge 120.0",
    location: "Los Angeles, CA",
    ip: "203.0.113.45",
    lastActive: "2 days ago",
    current: false,
  },
]

const securityEvents = [
  {
    id: 1,
    type: "login",
    description: "Successful login from new device",
    location: "New York, NY",
    timestamp: "2024-01-20 14:30:00",
    severity: "info",
  },
  {
    id: 2,
    type: "password_change",
    description: "Password changed successfully",
    location: "New York, NY",
    timestamp: "2024-01-18 09:15:00",
    severity: "success",
  },
  {
    id: 3,
    type: "failed_login",
    description: "Failed login attempt",
    location: "Unknown",
    timestamp: "2024-01-17 22:45:00",
    severity: "warning",
  },
  {
    id: 4,
    type: "api_access",
    description: "API key used for data access",
    location: "Server",
    timestamp: "2024-01-16 16:20:00",
    severity: "info",
  },
]

export function SecuritySettings() {
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorEnabled: true,
    loginNotifications: true,
    sessionTimeout: "24",
    ipWhitelist: false,
    apiRateLimit: true,
    passwordExpiry: "90",
    requireStrongPassword: true,
    allowMultipleSessions: true,
  })

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  })

  const handleSecuritySettingChange = (key: string, value: any) => {
    setSecuritySettings((prev) => ({ ...prev, [key]: value }))
  }

  const handlePasswordChange = (field: string, value: string) => {
    setPasswordData((prev) => ({ ...prev, [field]: value }))
  }

  const togglePasswordVisibility = (field: string) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }))
  }

  const terminateSession = (sessionId: number) => {
    // Handle session termination
    console.log(`Terminating session ${sessionId}`)
  }

  return (
    <div className="space-y-6">
      {/* Password Security */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E] flex items-center">
            <Key className="w-5 h-5 mr-2" />
            Password Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <Label htmlFor="currentPassword">Current Password</Label>
              <div className="relative">
                <Input
                  id="currentPassword"
                  type={showPasswords.current ? "text" : "password"}
                  value={passwordData.currentPassword}
                  onChange={(e) => handlePasswordChange("currentPassword", e.target.value)}
                  className="rounded-2xl mt-1 pr-10"
                  placeholder="Enter current password"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("current")}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                >
                  {showPasswords.current ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <Label htmlFor="newPassword">New Password</Label>
              <div className="relative">
                <Input
                  id="newPassword"
                  type={showPasswords.new ? "text" : "password"}
                  value={passwordData.newPassword}
                  onChange={(e) => handlePasswordChange("newPassword", e.target.value)}
                  className="rounded-2xl mt-1 pr-10"
                  placeholder="Enter new password"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("new")}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                >
                  {showPasswords.new ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showPasswords.confirm ? "text" : "password"}
                  value={passwordData.confirmPassword}
                  onChange={(e) => handlePasswordChange("confirmPassword", e.target.value)}
                  className="rounded-2xl mt-1 pr-10"
                  placeholder="Confirm new password"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("confirm")}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                >
                  {showPasswords.confirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Button className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl">Update Password</Button>
          </div>

          {/* Password Requirements */}
          <div className="p-4 bg-gray-50 rounded-2xl">
            <h4 className="font-medium text-[#0B1A2E] mb-2">Password Requirements</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                At least 8 characters long
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                Contains uppercase and lowercase letters
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                Contains at least one number
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                Contains at least one special character
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Two-Factor Authentication */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E] flex items-center">
            <Smartphone className="w-5 h-5 mr-2" />
            Two-Factor Authentication
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
            <div>
              <p className="font-medium text-[#0B1A2E]">Enable 2FA</p>
              <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge
                className={`rounded-full ${securitySettings.twoFactorEnabled ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}`}
              >
                {securitySettings.twoFactorEnabled ? "Enabled" : "Disabled"}
              </Badge>
              <Switch
                checked={securitySettings.twoFactorEnabled}
                onCheckedChange={(checked) => handleSecuritySettingChange("twoFactorEnabled", checked)}
              />
            </div>
          </div>

          {securitySettings.twoFactorEnabled && (
            <div className="space-y-4 ml-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <p className="font-medium text-green-800">Authenticator App Connected</p>
                </div>
                <p className="text-sm text-green-700 mb-3">Your account is protected with Google Authenticator</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="rounded-xl bg-transparent">
                    View Backup Codes
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-xl bg-transparent">
                    Reconfigure
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E] flex items-center">
            <Shield className="w-5 h-5 mr-2" />
            Security Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
              <div>
                <p className="font-medium text-[#0B1A2E]">Login Notifications</p>
                <p className="text-sm text-gray-600">Get notified of new login attempts</p>
              </div>
              <Switch
                checked={securitySettings.loginNotifications}
                onCheckedChange={(checked) => handleSecuritySettingChange("loginNotifications", checked)}
              />
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
              <div>
                <p className="font-medium text-[#0B1A2E]">IP Whitelist</p>
                <p className="text-sm text-gray-600">Restrict access to specific IP addresses</p>
              </div>
              <Switch
                checked={securitySettings.ipWhitelist}
                onCheckedChange={(checked) => handleSecuritySettingChange("ipWhitelist", checked)}
              />
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
              <div>
                <p className="font-medium text-[#0B1A2E]">API Rate Limiting</p>
                <p className="text-sm text-gray-600">Limit API requests per hour</p>
              </div>
              <Switch
                checked={securitySettings.apiRateLimit}
                onCheckedChange={(checked) => handleSecuritySettingChange("apiRateLimit", checked)}
              />
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
              <div>
                <p className="font-medium text-[#0B1A2E]">Multiple Sessions</p>
                <p className="text-sm text-gray-600">Allow login from multiple devices</p>
              </div>
              <Switch
                checked={securitySettings.allowMultipleSessions}
                onCheckedChange={(checked) => handleSecuritySettingChange("allowMultipleSessions", checked)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="sessionTimeout">Session Timeout (hours)</Label>
              <Select
                value={securitySettings.sessionTimeout}
                onValueChange={(value) => handleSecuritySettingChange("sessionTimeout", value)}
              >
                <SelectTrigger className="rounded-2xl mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 hour</SelectItem>
                  <SelectItem value="4">4 hours</SelectItem>
                  <SelectItem value="8">8 hours</SelectItem>
                  <SelectItem value="24">24 hours</SelectItem>
                  <SelectItem value="168">1 week</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="passwordExpiry">Password Expiry (days)</Label>
              <Select
                value={securitySettings.passwordExpiry}
                onValueChange={(value) => handleSecuritySettingChange("passwordExpiry", value)}
              >
                <SelectTrigger className="rounded-2xl mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">30 days</SelectItem>
                  <SelectItem value="60">60 days</SelectItem>
                  <SelectItem value="90">90 days</SelectItem>
                  <SelectItem value="180">180 days</SelectItem>
                  <SelectItem value="never">Never</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Sessions */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Active Sessions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {loginSessions.map((session) => (
              <div
                key={session.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-[#A88FEF]/10 rounded-xl">
                    <Smartphone className="w-5 h-5 text-[#A88FEF]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-[#0B1A2E]">{session.device}</p>
                      {session.current && (
                        <Badge className="bg-green-100 text-green-800 rounded-full text-xs">Current</Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">
                      {session.browser} • {session.location}
                    </p>
                    <p className="text-xs text-gray-500">
                      IP: {session.ip} • {session.lastActive}
                    </p>
                  </div>
                </div>
                {!session.current && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl text-red-600 hover:text-red-700 bg-transparent"
                    onClick={() => terminateSession(session.id)}
                  >
                    Terminate
                  </Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Security Events */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Recent Security Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {securityEvents.map((event) => (
              <div key={event.id} className="flex items-center gap-4 p-3 border border-gray-200 rounded-xl">
                <div
                  className={`p-2 rounded-xl ${
                    event.severity === "success"
                      ? "bg-green-100"
                      : event.severity === "warning"
                        ? "bg-yellow-100"
                        : event.severity === "error"
                          ? "bg-red-100"
                          : "bg-blue-100"
                  }`}
                >
                  {event.severity === "success" && <CheckCircle className="w-4 h-4 text-green-600" />}
                  {event.severity === "warning" && <AlertTriangle className="w-4 h-4 text-yellow-600" />}
                  {event.severity === "error" && <AlertTriangle className="w-4 h-4 text-red-600" />}
                  {event.severity === "info" && <Shield className="w-4 h-4 text-blue-600" />}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-[#0B1A2E] text-sm">{event.description}</p>
                  <p className="text-xs text-gray-500">
                    {event.location} • {event.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl">
          <Save className="w-4 h-4 mr-2" />
          Save Security Settings
        </Button>
      </div>
    </div>
  )
}
