"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, Trash2 } from "lucide-react"

interface TripsTabProps {
  userId: string
}

interface Trip {
  id: string
  title: string
  destination: string
  duration: string
  description: string
  startDate: string
  image?: string
}

const SAMPLE_TRIPS: Trip[] = [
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
  {
    id: "4",
    title: "Lonavala Monsoon Trek",
    destination: "Lonavala",
    duration: "2 days",
    description: "Experience the beauty of monsoon season with waterfall hikes.",
    startDate: "2024-07-05",
  },
]

export function TripsTab({ userId }: TripsTabProps) {
  const [trips, setTrips] = useState<Trip[]>(SAMPLE_TRIPS)
  const [deleting, setDeleting] = useState<string | null>(null)

  const handleDeleteTrip = (tripId: string) => {
    setDeleting(tripId)
    setTimeout(() => {
      setTrips(trips.filter((t) => t.id !== tripId))
      setDeleting(null)
    }, 500)
  }

  const handleDownloadPDF = (trip: Trip) => {
    // Simulate downloading PDF
    const content = `
Trip: ${trip.title}
Destination: ${trip.destination}
Duration: ${trip.duration}
Start Date: ${trip.startDate}
Description: ${trip.description}
    `
    const element = document.createElement("a")
    element.setAttribute(
      "href",
      "data:text/plain;charset=utf-8," + encodeURIComponent(content)
    )
    element.setAttribute("download", `${trip.title}.txt`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  if (trips.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-5xl mb-4">🗺️</div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">No Trips Yet</h3>
        <p className="text-gray-600 mb-6">Start planning your next adventure with our AI chatbot!</p>
        <Button asChild>
          <a href="/chat">Plan a Trip</a>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Your Saved Trips</h2>
          <p className="text-gray-600 mt-1">
            {trips.length} trip{trips.length !== 1 ? "s" : ""} saved
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {trips.map((trip) => (
          <Card
            key={trip.id}
            className={`overflow-hidden transition-all ${
              deleting === trip.id ? "opacity-50" : ""
            }`}
          >
            <div className="h-40 bg-gradient-to-br from-[#FF6B35]/20 to-[#9D4EDD]/20 flex items-center justify-center text-6xl">
              {trip.destination.includes("Mumbai") && "🌊"}
              {trip.destination.includes("Pune") && "🏰"}
              {trip.destination.includes("Igatpuri") && "⛰️"}
              {trip.destination.includes("Lonavala") && "🌿"}
            </div>

            <CardContent className="pt-6">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {trip.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-3 py-1 bg-orange-100 text-[#FF6B35] rounded-full text-sm font-medium">
                    {trip.destination}
                  </span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    {trip.duration}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-3">
                  {trip.description}
                </p>
                <p className="text-xs text-gray-500">
                  Starts: {new Date(trip.startDate).toLocaleDateString()}
                </p>
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-200">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDownloadPDF(trip)}
                  className="flex-1 gap-2"
                >
                  <Download size={16} />
                  Download PDF
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteTrip(trip.id)}
                  disabled={deleting === trip.id}
                  className="gap-2"
                >
                  <Trash2 size={16} />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
