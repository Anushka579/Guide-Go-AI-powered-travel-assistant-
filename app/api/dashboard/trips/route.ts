import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // In a real app, you would fetch this from the database
    // For now, returning mock data
    const trips = [
      {
        id: "1",
        title: "Pune Heritage Tour",
        destination: "Pune",
        duration: "3 days",
        description: "Explore the cultural heritage of Pune with visits to historical sites and local markets.",
        startDate: "2024-04-15",
      },
      {
        id: "2",
        title: "Mumbai Beach Getaway",
        destination: "Mumbai",
        duration: "2 days",
        description: "Relax at the beaches and enjoy the vibrant nightlife of Mumbai.",
        startDate: "2024-05-10",
      },
      {
        id: "3",
        title: "Igatpuri Adventure",
        destination: "Igatpuri",
        duration: "4 days",
        description: "Trek through the Western Ghats and experience adventure sports.",
        startDate: "2024-06-20",
      },
    ]

    return NextResponse.json(trips)
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch trips" },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const tripId = searchParams.get("id")

    if (!tripId) {
      return NextResponse.json(
        { error: "Trip ID is required" },
        { status: 400 }
      )
    }

    // In a real app, you would delete from the database
    return NextResponse.json({
      message: "Trip deleted successfully",
      tripId,
    })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete trip" },
      { status: 500 }
    )
  }
}
