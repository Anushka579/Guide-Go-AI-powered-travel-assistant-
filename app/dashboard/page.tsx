"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProfileTab } from "@/components/dashboard/profile-tab"
import { PreferencesTab } from "@/components/dashboard/preferences-tab"
import { TripsTab } from "@/components/dashboard/trips-tab"
import { ChatsTab } from "@/components/dashboard/chats-tab"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/hooks/use-auth"
import { LogOut } from "lucide-react"

export default function DashboardPage() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [activeTab, setActiveTab] = useState("profile")

  useEffect(() => {
    // Check if user is logged in
    if (!loading && !user) {
      router.push("/auth/login")
    }

    // Check if user is admin and redirect them
    if (!loading && user) {
      // You can check user metadata or a role field here
      // For now, we'll assume if email is in admin list or has admin flag
      const adminEmails = ["admin@guidego.com"] // Add admin emails here
      if (adminEmails.includes(user.email || "")) {
        router.push("/admin")
      }
    }
  }, [user, loading, router])

  const handleLogout = async () => {
    // Logout logic would be handled by useAuth hook
    router.push("/auth/login")
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-white">
        <Navbar />
        <div className="flex items-center justify-center pt-32 pb-20">
          <p className="text-xl text-gray-600">Loading your dashboard...</p>
        </div>
        <Footer />
      </main>
    )
  }

  if (!user) {
    return null
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <div className="border-b border-gray-200 bg-gradient-to-r from-[#FF6B35]/5 to-[#9D4EDD]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">My Dashboard</h1>
              <p className="text-gray-600 mt-2">
                Manage your travel preferences, saved trips, and chat history
              </p>
            </div>
            <div className="flex gap-3">
              <Link href="/auth/login?admin=true">
                <Button variant="outline" className="gap-2">
                  Admin Login
                </Button>
              </Link>
              <Button
                variant="destructive"
                onClick={handleLogout}
                className="gap-2"
              >
                <LogOut size={18} />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="profile" className="text-base">
              Profile
            </TabsTrigger>
            <TabsTrigger value="preferences" className="text-base">
              Preferences
            </TabsTrigger>
            <TabsTrigger value="trips" className="text-base">
              Trips
            </TabsTrigger>
            <TabsTrigger value="chats" className="text-base">
              Chats
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-8">
            <ProfileTab user={user} />
          </TabsContent>

          <TabsContent value="preferences" className="mt-8">
            <PreferencesTab userId={user.id} />
          </TabsContent>

          <TabsContent value="trips" className="mt-8">
            <TripsTab userId={user.id} />
          </TabsContent>

          <TabsContent value="chats" className="mt-8">
            <ChatsTab userId={user.id} />
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </main>
  )
}
