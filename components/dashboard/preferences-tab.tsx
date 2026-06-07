"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Check } from "lucide-react"

interface PreferencesTabProps {
  userId: string
}

const CITIES = [
  "Mumbai",
  "Pune",
  "Nagpur",
  "Nashik",
  "Aurangabad",
  "Lonavala",
  "Mahabaleshwar",
  "Shirdi",
]

const TRAVEL_STYLES = [
  "Cultural Explorer",
  "Adventure Seeker",
  "Relaxation Lover",
  "Foodie Traveler",
  "Budget Backpacker",
  "Luxury Traveler",
]

const INTERESTS = [
  "Historical Sites",
  "Local Food",
  "Nature & Wildlife",
  "Adventure Sports",
  "Religious Places",
  "Beaches",
  "Hill Stations",
  "Shopping",
  "Photography",
  "Nightlife",
]

export function PreferencesTab({ userId }: PreferencesTabProps) {
  const { toast } = useToast()
  const [favoriteCity, setFavoriteCity] = useState("Mumbai")
  const [travelStyle, setTravelStyle] = useState("Cultural Explorer")
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Historical Sites",
    "Local Food",
    "Nature & Wildlife",
  ])
  const [saving, setSaving] = useState(false)

  const handleInterestToggle = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest].slice(0, 8) // Limit to 8 selections
    )
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Success",
        description: "Your preferences have been saved successfully!",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save preferences. Please try again.",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Favorite City */}
      <Card>
        <CardHeader>
          <CardTitle>Favorite City</CardTitle>
          <CardDescription>
            Choose your preferred destination in Maharashtra
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="w-full md:w-64">
            <Select value={favoriteCity} onValueChange={setFavoriteCity}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CITIES.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Travel Style */}
      <Card>
        <CardHeader>
          <CardTitle>Travel Style</CardTitle>
          <CardDescription>
            How would you like to travel?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TRAVEL_STYLES.map((style) => (
              <div
                key={style}
                onClick={() => setTravelStyle(style)}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  travelStyle === style
                    ? "border-[#FF6B35] bg-[#FF6B35]/5"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-gray-900">{style}</p>
                  {travelStyle === style && (
                    <div className="h-5 w-5 rounded-full bg-[#FF6B35] flex items-center justify-center">
                      <Check size={14} className="text-white" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Interests */}
      <Card>
        <CardHeader>
          <CardTitle>Travel Interests</CardTitle>
          <CardDescription>
            Select up to 8 interests to personalize your recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {INTERESTS.map((interest) => (
              <button
                key={interest}
                onClick={() => handleInterestToggle(interest)}
                className={`px-4 py-3 rounded-full font-medium text-sm transition-all ${
                  selectedInterests.includes(interest)
                    ? "bg-[#FF6B35] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-4">
            {selectedInterests.length}/8 interests selected
          </p>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          disabled={saving}
          size="lg"
          className="gap-2"
        >
          {saving ? "Saving..." : "Save Preferences"}
        </Button>
      </div>
    </div>
  )
}
