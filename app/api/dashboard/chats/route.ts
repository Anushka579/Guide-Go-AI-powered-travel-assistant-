import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // In a real app, you would fetch this from the database
    // For now, returning mock data
    const chats = [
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

    return NextResponse.json(chats)
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch chats" },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const chatId = searchParams.get("id")

    if (!chatId) {
      return NextResponse.json(
        { error: "Chat ID is required" },
        { status: 400 }
      )
    }

    // In a real app, you would delete from the database
    return NextResponse.json({
      message: "Chat deleted successfully",
      chatId,
    })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete chat" },
      { status: 500 }
    )
  }
}
