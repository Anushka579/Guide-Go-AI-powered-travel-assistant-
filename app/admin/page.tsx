"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Users, UserCheck, MessageSquare, Clock } from "lucide-react"
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, PieChart, Pie, Cell, Legend } from "recharts"

const summaryData = [
  {
    title: "Total Registered Users",
    value: "1,240",
    icon: Users,
    color: "text-blue-600",
  },
  {
    title: "Total Logged-in Users (Today)",
    value: "342",
    icon: UserCheck,
    color: "text-green-600",
  },
  {
    title: "Total Conversations",
    value: "8,502",
    icon: MessageSquare,
    color: "text-purple-600",
  },
  {
    title: "Average Response Time",
    value: "1.2s",
    icon: Clock,
    color: "text-orange-600",
  },
]

const loginActivityData = [
  { name: "Mon", logins: 120 },
  { name: "Tue", logins: 150 },
  { name: "Wed", logins: 180 },
  { name: "Thu", logins: 140 },
  { name: "Fri", logins: 200 },
  { name: "Sat", logins: 110 },
  { name: "Sun", logins: 90 },
]

const dailyConversationsData = [
    { name: "Mon", conversations: 50 },
    { name: "Tue", conversations: 70 },
    { name: "Wed", conversations: 65 },
    { name: "Thu", conversations: 80 },
    { name: "Fri", conversations: 95 },
    { name: "Sat", conversations: 120 },
    { name: "Sun", conversations: 100 },
]

const userSatisfactionData = [
  { name: "Positive", value: 75, color: "#10B981" }, // Green
  { name: "Neutral", value: 15, color: "#F59E0B" }, // Yellow
  { name: "Negative", value: 10, color: "#EF4444" }, // Red
]

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* 1. Top Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {summaryData.map((item, index) => {
            const Icon = item.icon
            return (
              <Card key={index} className="shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-500">
                    {item.title}
                  </CardTitle>
                  <Icon className={`h-4 w-4 ${item.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{item.value}</div>
                </CardContent>
              </Card>
            )
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* 3. Login Activity Section */}
        <Card className="col-span-1 shadow-sm">
          <CardHeader>
            <CardTitle>Login Activity Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={loginActivityData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} TickFormatter={(value: any) => `${value}`} />
                  <Tooltip />
                  <Line type="monotone" dataKey="logins" stroke="#3B82F6" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 4. Chatbot Statistics Section - Pie Chart */}
        <Card className="col-span-1 shadow-sm">
          <CardHeader>
            <CardTitle>User Satisfaction Rate</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="h-[300px] w-full flex justify-center items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={userSatisfactionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {userSatisfactionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
             </div>
          </CardContent>
        </Card>
      </div>
      
       {/* 4. Chatbot Statistics Section - Daily Conversations Bar Chart */}
       <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Daily Chatbot Conversations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyConversationsData}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} TickFormatter={(value: any) => `${value}`} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="conversations" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

    </div>
  )
}
