"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Users, Plus, Mail, Shield, Eye, Trash2 } from "lucide-react"

const teamMembers = [
  {
    id: 1,
    name: "John Doe",
    email: "john@propay.com",
    role: "Admin",
    status: "Active",
    joinDate: "2023-01-15",
    lastActive: "2 hours ago",
    permissions: ["Full Access"],
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@propay.com",
    role: "Manager",
    status: "Active",
    joinDate: "2023-02-20",
    lastActive: "1 day ago",
    permissions: ["Analytics", "Orders", "Customers"],
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike@propay.com",
    role: "Viewer",
    status: "Inactive",
    joinDate: "2023-03-10",
    lastActive: "1 week ago",
    permissions: ["View Only"],
  },
  {
    id: 4,
    name: "Sarah Wilson",
    email: "sarah@propay.com",
    role: "Manager",
    status: "Active",
    joinDate: "2023-04-05",
    lastActive: "30 minutes ago",
    permissions: ["Inventory", "Products", "Analytics"],
  },
]

const rolePermissions = {
  Admin: ["Full Access", "User Management", "Settings", "Billing"],
  Manager: ["Analytics", "Orders", "Customers", "Inventory", "Products"],
  Viewer: ["View Only", "Export Data"],
}

export function TeamManagementSettings() {
  const [members, setMembers] = useState(teamMembers)
  const [inviteEmail, setInviteEmail] = useState("")
  const [inviteRole, setInviteRole] = useState("Viewer")

  const handleInvite = () => {
    if (inviteEmail) {
      const newMember = {
        id: Date.now(), // Use timestamp for unique ID
        name: inviteEmail.split("@")[0],
        email: inviteEmail,
        role: inviteRole,
        status: "Pending",
        joinDate: new Date().toISOString().split("T")[0],
        lastActive: "Never",
        permissions: rolePermissions[inviteRole as keyof typeof rolePermissions],
      }
      setMembers([...members, newMember])
      setInviteEmail("")
      setInviteRole("Viewer")
    }
  }

  const handleRoleChange = (memberId: number, newRole: string) => {
    setMembers(
      members.map((member) =>
        member.id === memberId
          ? { ...member, role: newRole, permissions: rolePermissions[newRole as keyof typeof rolePermissions] }
          : member,
      ),
    )
  }

  const handleRemoveMember = (memberId: number) => {
    setMembers(members.filter((member) => member.id !== memberId))
  }

  return (
    <div className="space-y-6">
      {/* Team Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6 text-center">
            <p className="text-2xl font-bold text-[#0B1A2E]">{members.length}</p>
            <p className="text-sm text-gray-600">Total Members</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6 text-center">
            <p className="text-2xl font-bold text-green-600">{members.filter((m) => m.status === "Active").length}</p>
            <p className="text-sm text-gray-600">Active</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6 text-center">
            <p className="text-2xl font-bold text-yellow-600">{members.filter((m) => m.status === "Pending").length}</p>
            <p className="text-sm text-gray-600">Pending</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-0 shadow-lg bg-white">
          <CardContent className="p-6 text-center">
            <p className="text-2xl font-bold text-[#A88FEF]">{members.filter((m) => m.role === "Admin").length}</p>
            <p className="text-sm text-gray-600">Admins</p>
          </CardContent>
        </Card>
      </div>

      {/* Invite New Member */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-[#0B1A2E] flex items-center">
              <Plus className="w-5 h-5 mr-2" />
              Invite Team Member
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Label htmlFor="inviteEmail">Email Address</Label>
              <Input
                id="inviteEmail"
                type="email"
                placeholder="colleague@company.com"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="rounded-2xl mt-1"
              />
            </div>
            <div className="w-full md:w-48">
              <Label htmlFor="inviteRole">Role</Label>
              <Select value={inviteRole} onValueChange={setInviteRole}>
                <SelectTrigger className="rounded-2xl mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="Manager">Manager</SelectItem>
                  <SelectItem value="Viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button onClick={handleInvite} className="bg-[#A88FEF] hover:bg-[#9A7EE8] rounded-2xl">
                <Mail className="w-4 h-4 mr-2" />
                Send Invite
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Team Members List */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E] flex items-center">
            <Users className="w-5 h-5 mr-2" />
            Team Members
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {members.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl hover:border-[#A88FEF] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={`/placeholder.svg?height=48&width=48`} />
                    <AvatarFallback className="bg-[#A88FEF] text-white">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-[#0B1A2E]">{member.name}</p>
                      {member.role === "Admin" && <Shield className="w-4 h-4 text-[#A88FEF]" />}
                    </div>
                    <p className="text-sm text-gray-600">{member.email}</p>
                    <p className="text-xs text-gray-500">Last active: {member.lastActive}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <Badge
                      className={`rounded-full mb-1 ${
                        member.status === "Active"
                          ? "bg-green-100 text-green-800"
                          : member.status === "Pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {member.status}
                    </Badge>
                    <div className="flex flex-wrap gap-1">
                      {member.permissions.slice(0, 2).map((permission, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs rounded-full">
                          {permission}
                        </Badge>
                      ))}
                      {member.permissions.length > 2 && (
                        <Badge variant="secondary" className="text-xs rounded-full">
                          +{member.permissions.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <Select value={member.role} onValueChange={(value) => handleRoleChange(member.id, value)}>
                    <SelectTrigger className="w-32 rounded-2xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Admin">Admin</SelectItem>
                      <SelectItem value="Manager">Manager</SelectItem>
                      <SelectItem value="Viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="rounded-xl bg-transparent">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="rounded-2xl">
                        <DialogHeader>
                          <DialogTitle>Member Details</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="flex items-center gap-4">
                            <Avatar className="w-16 h-16">
                              <AvatarFallback className="bg-[#A88FEF] text-white text-lg">
                                {member.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="font-semibold text-[#0B1A2E]">{member.name}</h3>
                              <p className="text-gray-600">{member.email}</p>
                              <p className="text-sm text-gray-500">Joined: {member.joinDate}</p>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium text-[#0B1A2E] mb-2">Permissions</h4>
                            <div className="flex flex-wrap gap-2">
                              {member.permissions.map((permission, idx) => (
                                <Badge key={idx} variant="secondary" className="rounded-full">
                                  {permission}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>

                    {member.id !== 1 && ( // Don't allow removing the main admin
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-xl text-red-600 hover:text-red-700 bg-transparent"
                        onClick={() => handleRemoveMember(member.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Role Permissions */}
      <Card className="rounded-2xl border-0 shadow-lg bg-white">
        <CardHeader>
          <CardTitle className="text-[#0B1A2E]">Role Permissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(rolePermissions).map(([role, permissions]) => (
              <div key={role} className="p-4 border border-gray-200 rounded-2xl">
                <h3 className="font-semibold text-[#0B1A2E] mb-3 flex items-center">
                  {role === "Admin" && <Shield className="w-4 h-4 mr-2 text-[#A88FEF]" />}
                  {role}
                </h3>
                <div className="space-y-2">
                  {permissions.map((permission, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-[#A88FEF] rounded-full mr-2" />
                      {permission}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
