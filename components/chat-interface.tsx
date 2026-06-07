"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Send, Loader, Sparkles, Trash2 } from "lucide-react"

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: Date
}

// Generate a simple UUID (alternative to uuid package)
const generateId = () => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: generateId(),
      type: "bot",
      content: `🌟 Welcome to GuideGo! I'm your AI travel guide for Maharashtra. Ask me anything — trip planning, hotels, food, treks, temples, beaches, forts, wildlife, or any destination across Maharashtra. Try: 'Plan a 3-day trip to Solapur' or 'Best places in Konkan' 🗺️`,
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userInput = input.trim()

    // Add user message
    const userMessage: Message = {
      id: generateId(),
      type: "user",
      content: userInput,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {
      // Build conversation history for the AI
      const history = messages
        .filter((m) => m.id !== messages[0]?.id || messages.length > 1)
        .map((m) => ({
          role: m.type === "user" ? "user" : "assistant",
          content: m.content,
        }))

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userInput, history }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `HTTP error ${response.status}`)
      }

      const data = await response.json()
      const replyText = data.reply || "I couldn't generate a response. Please try again."

      const botResponse: Message = {
        id: generateId(),
        type: "bot",
        content: replyText,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botResponse])
    } catch (error: any) {
      console.error("Chat error:", error)
      const errorMsg =
        error instanceof Error && error.message.includes("API key")
          ? "⚠️ AI service not configured. Please add your Google AI API key to .env.local (GOOGLE_GENERATIVE_AI_API_KEY)."
          : "Sorry, I couldn't process your request. Please try again later."

      const errorResponse: Message = {
        id: generateId(),
        type: "bot",
        content: errorMsg,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorResponse])
    } finally {
      setLoading(false)
    }
  }

  const clearChat = () => {
    setMessages([
      {
        id: generateId(),
        type: "bot",
        content: `🌟 Chat cleared! I'm your AI travel guide for Maharashtra. Ask me anything about any destination — cities, beaches, forts, temples, wildlife, or plan your perfect trip! 🗺️`,
        timestamp: new Date(),
      },
    ])
  }

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] max-w-4xl mx-auto w-full">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FF6B35] to-[#9D4EDD] text-white px-6 py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Sparkles size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">GuideGo Assistant</h1>
              <p className="text-white/80 text-sm">AI-Powered Travel Guide for All of Maharashtra 🌍</p>
            </div>
          </div>
          <button onClick={clearChat} className="p-2 hover:bg-white/10 rounded-lg transition" title="Clear chat">
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 bg-gray-50">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-md lg:max-w-xl px-4 py-3 rounded-2xl whitespace-pre-wrap ${
                message.type === "user"
                  ? "bg-[#FF6B35] text-white rounded-br-none"
                  : "bg-white text-gray-900 border border-gray-200 rounded-bl-none shadow-sm"
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 px-4 py-3 rounded-2xl rounded-bl-none">
              <div className="flex items-center gap-2">
                <Loader size={18} className="animate-spin text-[#FF6B35]" />
                <span className="text-gray-600">GuideGo is thinking...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-6 py-6 bg-white border-t border-gray-200">
        <form onSubmit={handleSendMessage} className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me about any Maharashtra destination, plan your trip, find hotels & food... 🌍"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-[#FF6B35] focus:ring-2 focus:ring-[#FF6B35]/20"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-[#FF6B35] text-white px-6 py-3 rounded-full font-medium hover:bg-[#E55A2B] disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2"
          >
            <Send size={18} />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
        <p className="text-xs text-gray-500 mt-3 text-center">
          💡 Powered by Free AI — Ask anything about Maharashtra travel!
        </p>
      </div>
    </div>
  )
}
