"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, Trash2 } from "lucide-react"
import Link from "next/link"

interface ChatsTabProps {
  userId: string
}

interface Chat {
  id: string
  title: string
  lastUpdated: string
  messageCount: number
}

const SAMPLE_CHATS: Chat[] = [
  {
    id: "1",
    title: "Igatpuri 3-day itinerary",
    lastUpdated: "Today at 2:30 PM",
    messageCount: 12,
  },
  {
    id: "2",
    title: "Budget trip planning for Mumbai",
    lastUpdated: "Yesterday at 5:15 PM",
    messageCount: 8,
  },
  {
    id: "3",
    title: "Adventure activities in Lonavala",
    lastUpdated: "3 days ago",
    messageCount: 15,
  },
  {
    id: "4",
    title: "Best food places in Pune",
    lastUpdated: "1 week ago",
    messageCount: 6,
  },
  {
    id: "5",
    title: "Religious sites tour planning",
    lastUpdated: "2 weeks ago",
    messageCount: 10,
  },
]

export function ChatsTab({ userId }: ChatsTabProps) {
  const [chats, setChats] = useState<Chat[]>(SAMPLE_CHATS)
  const [deleting, setDeleting] = useState<string | null>(null)

  const handleDeleteChat = (chatId: string) => {
    setDeleting(chatId)
    setTimeout(() => {
      setChats(chats.filter((c) => c.id !== chatId))
      setDeleting(null)
    }, 500)
  }

  if (chats.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-5xl mb-4">💬</div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">No Chat History</h3>
        <p className="text-gray-600 mb-6">
          Start a conversation with our AI assistant to plan your next trip!
        </p>
        <Button asChild>
          <a href="/chat">Start New Chat</a>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Chat History</h2>
          <p className="text-gray-600 mt-1">
            {chats.length} conversation{chats.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button asChild>
          <a href="/chat">New Chat</a>
        </Button>
      </div>

      <div className="space-y-4">
        {chats.map((chat) => (
          <Card
            key={chat.id}
            className={`transition-all hover:shadow-md cursor-pointer ${
              deleting === chat.id ? "opacity-50" : ""
            }`}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  {/* Chat Icon */}
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-[#FF6B35] to-[#E55A2B] flex items-center justify-center text-white shrink-0 mt-0.5">
                    <MessageCircle size={24} />
                  </div>

                  {/* Chat Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                      {chat.title}
                    </h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <span>Last updated: {chat.lastUpdated}</span>
                      <span className="inline-block px-2 py-1 bg-gray-100 rounded text-xs font-medium">
                        {chat.messageCount} messages
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="gap-2"
                  >
                    <a href={`/chat/${chat.id}`}>Continue Chat</a>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.preventDefault()
                      handleDeleteChat(chat.id)
                    }}
                    disabled={deleting === chat.id}
                    className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 size={16} />
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
