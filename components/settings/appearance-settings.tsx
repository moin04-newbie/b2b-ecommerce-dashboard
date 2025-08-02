"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Palette, Monitor, Sun, Moon, Smartphone, Save } from "lucide-react"

const themes = [
  { id: "light", name: "Light", preview: "bg-white", border: "border-gray-200" },
  { id: "dark", name: "Dark", preview: "bg-gray-900", border: "border-gray-700" },
  { id: "auto", name: "Auto", preview: "bg-gradient-to-br from-white to-gray-900", border: "border-gray-400" },
]

const colorSchemes = [
  { id: "purple", name: "Purple", color: "#A88FEF", secondary: "#0B1A2E" },
  { id: "blue", name: "Blue", color: "#3B82F6", secondary: "#1E40AF" },
  { id: "green", name: "Green", color: "#10B981", secondary: "#047857" },
  { id: "orange", name: "Orange", color: "#F59E0B", secondary: "#D97706" },
  { id: "red", name: "Red", color: "#EF4444", secondary: "#DC2626" },
  { id: "indigo", name: "Indigo", color: "#6366F1", secondary: "#4F46E5" },
]

const layouts = [
  { id: "sidebar-left", name: "Sidebar Left", description: "Traditional left sidebar layout" },
  { id: "sidebar-right", name: "Sidebar Right", description: "Right-aligned sidebar layout" },
  { id: "top-nav", name: "Top Navigation", description: "Horizontal navigation bar" },
  { id: "compact", name: "Compact", description: "Space-efficient compact layout" },
]

interface AppearanceSettingsProps {
  themeMode?: string
  setThemeMode?: (mode: string) => void
}

export function AppearanceSettings({ themeMode = "light", setThemeMode }: AppearanceSettingsProps) {
  const [settings, setSettings] = useState({
    theme: themeMode,
    colorScheme: "purple",
    layout: "sidebar-left",
    fontSize: [16],
    compactMode: false,
    animations: true,
    highContrast: false,
    reducedMotion: false,
    sidebarCollapsed: false,
    showBreadcrumbs: true,
    showTooltips: true,
    customBackground: false,
  })

  const handleSettingChange = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-6">
      {/* Theme Selection */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E] flex items-center">
            <Palette className="w-5 h-5 mr-2" />
            Theme & Colors
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <label className="text-sm font-medium text-[#0B1A2E] mb-3 block">Theme Mode</label>
            <div className="grid grid-cols-3 gap-4">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => setThemeMode?.(theme.id)}
                  className={`p-4 border-2 rounded-2xl transition-colors ${
                    themeMode === theme.id ? "border-[#A88FEF]" : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div
                    className={`w-full h-16 ${theme.preview} ${theme.border} border rounded-xl mb-3 flex items-center justify-center`}
                  >
                    {theme.id === "light" && <Sun className="w-6 h-6 text-gray-600" />}
                    {theme.id === "dark" && <Moon className="w-6 h-6 text-white" />}
                    {theme.id === "auto" && <Monitor className="w-6 h-6 text-gray-600" />}
                  </div>
                  <p className="text-sm font-medium text-[#0B1A2E]">{theme.name}</p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-[#0B1A2E] mb-3 block">Color Scheme</label>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {colorSchemes.map((scheme) => (
                <button
                  key={scheme.id}
                  onClick={() => handleSettingChange("colorScheme", scheme.id)}
                  className={`p-3 border-2 rounded-2xl transition-colors ${
                    settings.colorScheme === scheme.id ? "border-[#A88FEF]" : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex gap-1 mb-2">
                    <div className="w-6 h-6 rounded-full" style={{ backgroundColor: scheme.color }} />
                    <div className="w-6 h-6 rounded-full" style={{ backgroundColor: scheme.secondary }} />
                  </div>
                  <p className="text-xs font-medium text-[#0B1A2E]">{scheme.name}</p>
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Layout Settings */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Layout & Navigation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <label className="text-sm font-medium text-[#0B1A2E] mb-3 block">Layout Style</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {layouts.map((layout) => (
                <button
                  key={layout.id}
                  onClick={() => handleSettingChange("layout", layout.id)}
                  className={`p-4 border-2 rounded-2xl text-left transition-colors ${
                    settings.layout === layout.id
                      ? "border-[#A88FEF] bg-[#A88FEF]/5"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <p className="font-medium text-[#0B1A2E] mb-1">{layout.name}</p>
                  <p className="text-sm text-gray-600">{layout.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
              <div>
                <p className="font-medium text-[#0B1A2E]">Compact Mode</p>
                <p className="text-sm text-gray-600">Reduce spacing and padding</p>
              </div>
              <Switch
                checked={settings.compactMode}
                onCheckedChange={(checked) => handleSettingChange("compactMode", checked)}
              />
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
              <div>
                <p className="font-medium text-[#0B1A2E]">Sidebar Collapsed</p>
                <p className="text-sm text-gray-600">Start with collapsed sidebar</p>
              </div>
              <Switch
                checked={settings.sidebarCollapsed}
                onCheckedChange={(checked) => handleSettingChange("sidebarCollapsed", checked)}
              />
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
              <div>
                <p className="font-medium text-[#0B1A2E]">Show Breadcrumbs</p>
                <p className="text-sm text-gray-600">Display navigation breadcrumbs</p>
              </div>
              <Switch
                checked={settings.showBreadcrumbs}
                onCheckedChange={(checked) => handleSettingChange("showBreadcrumbs", checked)}
              />
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
              <div>
                <p className="font-medium text-[#0B1A2E]">Show Tooltips</p>
                <p className="text-sm text-gray-600">Display helpful tooltips</p>
              </div>
              <Switch
                checked={settings.showTooltips}
                onCheckedChange={(checked) => handleSettingChange("showTooltips", checked)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Typography & Display */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Typography & Display</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <label className="text-sm font-medium text-[#0B1A2E] mb-3 block">Font Size: {settings.fontSize[0]}px</label>
            <Slider
              value={settings.fontSize}
              onValueChange={(value) => handleSettingChange("fontSize", value)}
              max={24}
              min={12}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Small (12px)</span>
              <span>Medium (16px)</span>
              <span>Large (24px)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
              <div>
                <p className="font-medium text-[#0B1A2E]">High Contrast</p>
                <p className="text-sm text-gray-600">Increase contrast for better visibility</p>
              </div>
              <Switch
                checked={settings.highContrast}
                onCheckedChange={(checked) => handleSettingChange("highContrast", checked)}
              />
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
              <div>
                <p className="font-medium text-[#0B1A2E]">Reduced Motion</p>
                <p className="text-sm text-gray-600">Minimize animations and transitions</p>
              </div>
              <Switch
                checked={settings.reducedMotion}
                onCheckedChange={(checked) => handleSettingChange("reducedMotion", checked)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Animation Settings */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Animation & Effects</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
            <div>
              <p className="font-medium text-[#0B1A2E]">Enable Animations</p>
              <p className="text-sm text-gray-600">Smooth transitions and hover effects</p>
            </div>
            <Switch
              checked={settings.animations}
              onCheckedChange={(checked) => handleSettingChange("animations", checked)}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
            <div>
              <p className="font-medium text-[#0B1A2E]">Custom Background</p>
              <p className="text-sm text-gray-600">Use custom background patterns</p>
            </div>
            <Switch
              checked={settings.customBackground}
              onCheckedChange={(checked) => handleSettingChange("customBackground", checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Preview Section */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="p-6 border-2 border-dashed border-gray-300 rounded-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-white"
                style={{ backgroundColor: colorSchemes.find((c) => c.id === settings.colorScheme)?.color }}
              >
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-[#0B1A2E]" style={{ fontSize: `${settings.fontSize[0]}px` }}>
                  Propay Dashboard
                </h3>
                <p className="text-gray-600 text-sm">Preview of your customized interface</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="h-8 bg-gray-200 rounded"></div>
              <div className="h-8 bg-gray-200 rounded"></div>
              <div className="h-8 bg-gray-200 rounded"></div>
            </div>
            <div className="h-16 bg-gray-100 rounded mb-2"></div>
            <div className="h-12 bg-gray-100 rounded"></div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl">
          <Save className="w-4 h-4 mr-2" />
          Save Appearance Settings
        </Button>
      </div>
    </div>
  )
}
