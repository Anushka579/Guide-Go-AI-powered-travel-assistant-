"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend } from "recharts"

const conversationData = [
    { name: "Mon", count: 45 },
    { name: "Tue", count: 68 },
    { name: "Wed", count: 52 },
    { name: "Thu", count: 70 },
    { name: "Fri", count: 90 },
    { name: "Sat", count: 115 },
    { name: "Sun", count: 85 },
]

const sentimentData = [
  { name: "Satisfied", value: 450, color: "#10B981" },
  { name: "Neutral", value: 120, color: "#F59E0B" },
  { name: "Dissatisfied", value: 30, color: "#EF4444" },
]

const topQueries = [
    { query: "Best hotels in Mumbai", count: 245 },
    { query: "Flights to Pune", count: 189 },
    { query: "Restaurants near me", count: 156 },
    { query: "Weather in Lonavala", count: 134 },
    { query: "Ajanta Caves timings", count: 98 },
]

export default function ChatbotStatsPage() {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-3xl font-bold tracking-tight">ChatBot Analytics</h2>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Conversations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8,502</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Chats Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">128</div>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.2s</div>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Satisfaction Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        <Card className="col-span-1 shadow-sm">
          <CardHeader>
             <CardTitle>Daily Conversations Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={conversationData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="count" stroke="#8B5CF6" strokeWidth={2} activeDot={{ r: 8 }} name="Conversations" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 shadow-sm">
          <CardHeader>
            <CardTitle>User Sentiment Analysis</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="h-[350px] w-full flex justify-center items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {sentimentData.map((entry, index) => (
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
      
      <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Top 5 Most Asked Queries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
               {topQueries.map((item, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-8 font-medium text-gray-500">{index + 1}.</div>
                    <div className="flex-1 font-medium">{item.query}</div>
                    <div className="text-gray-500">{item.count} times</div>
                  </div>
               ))}
            </div>
          </CardContent>
      </Card>
    </div>
  )
}
