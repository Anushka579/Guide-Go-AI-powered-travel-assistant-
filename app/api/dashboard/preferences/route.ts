import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // In a real app, you would fetch this from the database
    // For now, returning mock data
    const preferences = {
      favoriteCity: "Mumbai",
      travelStyle: "Cultural Explorer",
      interests: [
        "Historical Sites",
        "Local Food",
        "Nature & Wildlife",
      ],
    }

    return NextResponse.json(preferences)
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch preferences" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()

    // In a real app, you would update this in the database
    // For now, just returning the updated data
    return NextResponse.json({
      message: "Preferences updated successfully",
      preferences: body,
    })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update preferences" },
      { status: 500 }
    )
  }
}
