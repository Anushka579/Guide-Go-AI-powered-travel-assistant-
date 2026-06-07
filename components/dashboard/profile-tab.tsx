"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Edit2, Check, X } from "lucide-react"

interface ProfileTabProps {
  user?: {
    id?: string
    email?: string
    name?: string
    user_metadata?: any
  } | null
}

export function ProfileTab({ user }: ProfileTabProps) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(user?.user_metadata?.name || user?.name || "User")
  
  if (!user) {
    return <div className="text-center py-8">No user data available</div>
  }

  const firstName = name.split(" ")[0]
  const initials = firstName.charAt(0).toUpperCase()

  const handleSave = () => {
    // Save logic would update user profile
    setEditing(false)
  }

  const handleCancel = () => {
    setName(user?.user_metadata?.name || user?.name || "User")
    setEditing(false)
  }

  return (
    <div className="space-y-6">
      {/* User Info Card */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle>Your Profile</CardTitle>
          <CardDescription>Manage your personal information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Avatar and Name */}
            <div className="flex items-start gap-6">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#E55A2B] flex items-center justify-center text-white text-3xl font-bold shrink-0">
                {initials}
              </div>

              <div className="flex-1">
                <div className="space-y-4">
                  <div>
                    <Label className="text-lg font-semibold text-gray-700 mb-2 block">
                      Full Name
                    </Label>
                    {editing ? (
                      <div className="flex gap-2">
                        <Input
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="flex-1"
                          placeholder="Enter your full name"
                        />
                        <Button
                          size="sm"
                          onClick={handleSave}
                          className="gap-2"
                        >
                          <Check size={16} />
                          Save
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={handleCancel}
                          className="gap-2"
                        >
                          <X size={16} />
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between py-2">
                        <p className="text-lg font-semibold text-gray-900">{name}</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditing(true)}
                          className="gap-2"
                        >
                          <Edit2 size={16} />
                          Edit
                        </Button>
                      </div>
                    )}
                  </div>

                  <div>
                    <Label className="text-lg font-semibold text-gray-700 mb-2 block">
                      Email Address
                    </Label>
                    <p className="text-gray-900 py-2">{user?.email}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Saved Trips Card */}
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="inline-block h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <span className="text-2xl">🗺️</span>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">12</div>
              <p className="text-gray-600 font-medium">Saved Trips</p>
              <p className="text-sm text-gray-500 mt-1">Plan and organize your travels</p>
            </div>
          </CardContent>
        </Card>

        {/* Chat Sessions Card */}
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="inline-block h-16 w-16 rounded-full bg-purple-100 flex items-center justify-center mb-4">
                <span className="text-2xl">💬</span>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">24</div>
              <p className="text-gray-600 font-medium">Chat Sessions</p>
              <p className="text-sm text-gray-500 mt-1">Conversations with AI assistant</p>
            </div>
          </CardContent>
        </Card>

        {/* Interests Card */}
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="inline-block h-16 w-16 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                <span className="text-2xl">⭐</span>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">8</div>
              <p className="text-gray-600 font-medium">Interests</p>
              <p className="text-sm text-gray-500 mt-1">Your travel preferences</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
