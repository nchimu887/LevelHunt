"use client"

import type { User } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Mail, Phone, UserCheck, UserX, Shield } from "lucide-react"
import { getStatusBadgeColor } from "@/lib/utils/format"
import { useState, useEffect } from "react"

interface AdminUsersProps {
  users: User[]
  defaultFilter?: "all" | "students" | "landlords"
}

export function AdminUsers({ users, defaultFilter = "students" }: AdminUsersProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState(defaultFilter)

  useEffect(() => {
    if (defaultFilter === "all") {
      setActiveTab("students")
    } else {
      setActiveTab(defaultFilter)
    }
  }, [defaultFilter])

  const students = users.filter((u) => u.role === "student")
  const landlords = users.filter((u) => u.role === "landlord")
  const admins = users.filter((u) => u.role === "admin")

  const filterUsers = (userList: User[]) => {
    if (!searchQuery) return userList
    return userList.filter(
      (user) =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }

  const handleVerify = (userId: string) => {
    alert("User verified successfully!")
  }

  const handleSuspend = (userId: string) => {
    alert("User account suspended.")
  }

  const UserCard = ({ user }: { user: User }) => (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-semibold">{user.name}</h3>
            <Badge className={getStatusBadgeColor(user.verificationStatus)}>{user.verificationStatus}</Badge>
            <Badge variant="outline">{user.role}</Badge>
          </div>

          <div className="space-y-1 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>{user.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>{user.phone}</span>
            </div>
            {user.studentId && (
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                <span>Student ID: {user.studentId}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {user.verificationStatus !== "verified" && (
            <Button size="sm" className="bg-[#159895] hover:bg-[#1a5f7a]" onClick={() => handleVerify(user.id)}>
              <UserCheck className="h-4 w-4 mr-1" />
              Verify
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            className="text-red-600 hover:text-red-700 bg-transparent"
            onClick={() => handleSuspend(user.id)}
          >
            <UserX className="h-4 w-4 mr-1" />
            Suspend
          </Button>
        </div>
      </div>
    </Card>
  )

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search users by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-white">
          <TabsTrigger value="students">Students ({students.length})</TabsTrigger>
          <TabsTrigger value="landlords">Landlords ({landlords.length})</TabsTrigger>
          <TabsTrigger value="admins">Admins ({admins.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="students" className="space-y-4">
          {filterUsers(students).map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </TabsContent>

        <TabsContent value="landlords" className="space-y-4">
          {filterUsers(landlords).map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </TabsContent>

        <TabsContent value="admins" className="space-y-4">
          {filterUsers(admins).map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
