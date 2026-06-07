import { DestinationInfo } from "./maharashtra-destinations"

export interface ItineraryRequest {
  destination: string
  days: number
  budget: string
  interests: string[]
  travelers?: string
  season?: string
}

export function parseUserRequest(message: string): ItineraryRequest | null {
  const lowerMessage = message.toLowerCase()

  // Extract destination from all known cities
  const destinations = [
    // Major Cities
    "mumbai",
    "pune",
    "nagpur",
    "aurangabad",
    "chhatrapati sambhajinagar",
    "nashik",
    "nasik",
    "kolhapur",
    "solapur",
    "amravati",
    "nanded",
    "latur",
    "akola",
    "jalgaon",
    "ahmednagar",
    "satara",
    "sangli",
    "ratnagiri",
    "sindhudurg",
    "dhule",
    "washim",
    "buldhana",
    "yavatmal",
    "chandrapur",
    "gadchiroli",
    "beed",
    "osmanabad",
    "dharashiv",
    "parbhani",
    "hingoli",
    "ichalkaranji",
    "manmad",
    // Hill Stations
    "lonavala",
    "khandala",
    "mahabaleshwar",
    "panchgani",
    "matheran",
    "bhandardara",
    "amboli",
    "chikhaldara",
    "igatpuri",
    "jawhar",
    "malshej ghat",
    "kas plateau",
    "kas",
    // Beaches
    "alibaug",
    "kashid",
    "murud",
    "murud-janjira",
    "janjira",
    "ganpatipule",
    "tarkarli",
    "malvan",
    "harihareshwar",
    "shrivardhan",
    "diveagar",
    "velas",
    "guhagar",
    "bordi",
    "dahanu",
    "konkan",
    "kokan",
    // Heritage & Forts
    "ajanta",
    "ellora",
    "daulatabad",
    "shivneri",
    "pratapgad",
    "raigad",
    "lohagad",
    "sinhagad",
    "visapur",
    "tikona",
    "torna",
    "rajgad",
    "sindhudurg",
    "sindhudurg fort",
    // Temples & Spiritual
    "shirdi",
    "trimbakeshwar",
    "bhimashankar",
    "grishneshwar",
    "aundha nagnath",
    "parli vaijnath",
    "pandharpur",
    "tuljapur",
    "siddhivinayak",
    "jejuri",
    "alandi",
    "akkalkot",
    // Wildlife
    "tadoba",
    "melghat",
    "nagzira",
    "navegaon",
    "pench",
    "radhanagari",
    "tipeshwar",
    "bor",
    // Waterfalls
    "thoseghar",
    "devkund",
    "bhivpuri",
    "kune falls",
    "lingmala",
    "vajrai",
    "randha",
    // Adventure & Trekking
    "kalsubai",
    "harishchandragad",
    "rajmachi",
    "sandhan valley",
    "sandhan",
    "kalavantin",
    "prabalgad",
    "duke's nose",
    // Unique Destinations
    "lonar",
    "lonar crater",
    "pawna lake",
    "pawna",
    "mulshi",
    "panshet",
    "tamhini",
    // Legacy entries
    "pernem",
  ]

  let foundDestination = ""
  for (const dest of destinations) {
    if (lowerMessage.includes(dest)) {
      foundDestination = dest
      break
    }
  }

  if (!foundDestination) return null

  // Extract days
  const daysMatch = message.match(/(\d+)[\s-]?(?:day|days)/i)
  const days = daysMatch ? parseInt(daysMatch[1]) : 3

  // Extract budget
  let budget = "mid-range"
  if (lowerMessage.includes("budget") || lowerMessage.match(/₹?\s*[0-9,]+\s*(?:-|to)\s*[0-9,]+/)) {
    budget = "budget"
  }
  if (
    lowerMessage.includes("luxury") ||
    lowerMessage.includes("premium") ||
    lowerMessage.match(/₹?\s*25,?000\+|25k\+/)
  ) {
    budget = "luxury"
  }
  if (lowerMessage.match(/₹?\s*10,?000|10k/) || lowerMessage.includes("10-20")) {
    budget = "mid-range"
  }
  if (lowerMessage.match(/₹?\s*5,?000|5k/) || lowerMessage.includes("5-8")) {
    budget = "budget"
  }

  // Extract interests
  const interestKeywords: Record<string, string[]> = {
    culture: ["culture", "heritage", "history", "temple", "fort", "architecture", "monument"],
    adventure: ["adventure", "trekking", "trek", "climbing", "hiking", "sport", "adrenaline"],
    food: ["food", "cuisine", "eat", "restaurant", "culinary", "cooking", "taste", "diet"],
    nature: ["nature", "wildlife", "forest", "green", "trekking", "hiking", "hill", "mountain"],
    beach: ["beach", "sea", "water", "swimming", "coastal", "island", "shore"],
    spiritual: ["spiritual", "temple", "religion", "meditation", "yoga", "pilgrimage", "ashram"],
    photography: ["photography", "photo", "landscape", "scenic", "view", "sunset", "sunrise"],
    relaxation: ["relax", "rest", "calm", "spa", "wellness", "peace", "quiet"],
  }

  const interests: string[] = []
  for (const [interest, keywords] of Object.entries(interestKeywords)) {
    if (keywords.some((kw) => lowerMessage.includes(kw))) {
      interests.push(interest)
    }
  }

  // If no interests found, provide defaults based on destination
  if (interests.length === 0) {
    interests.push("culture", "nature")
  }

  return {
    destination: foundDestination,
    days,
    budget,
    interests,
  }
}

export function generateIntelligentItinerary(
  request: ItineraryRequest,
  destination: DestinationInfo
): string {
  const dayIndex = Math.min(request.days - 1, 4) // Max 5 days for variety

  // Sample itineraries for different day counts
  const itineraryTemplates: Record<number, Record<string, string[]>> = {
    1: {
      culture: [
        `📅 **Day 1: ${destination.name} - Quick Exploration**\n\n🌅 **Morning (6-10 AM):**\n• Visit ${destination.attractions[0]}\n• Light breakfast at local café\n\n🌤️ **Afternoon (10 AM - 4 PM):**\n• Explore ${destination.attractions[1]}\n• Lunch at famous local restaurant\n• Quick visit to ${destination.attractions[2] || "nearby market"}\n\n🌙 **Evening (4-8 PM):**\n• Relax at ${destination.attractions[3] || destination.attractions[0]}\n• Dinner with sunset view\n• Check local night market if available`,
      ],
      adventure: [
        `📅 **Day 1: ${destination.name} - Action-Packed**\n\n🌅 **Morning (6-10 AM):**\n• Early morning trek/activity at ${destination.attractions[0]}\n• Fresh breakfast\n\n🌤️ **Afternoon (10 AM - 4 PM):**\n• Adventure activity: Rock climbing/Paragliding/Water sports\n• Energy-filled lunch\n• Explore nature trails at ${destination.attractions[1]}\n\n🌙 **Evening (4-8 PM):**\n• Cool down with scenic views\n• Dinner celebrating the adventure\n• Rest and recover`,
      ],
    },
    2: {
      culture: [
        `📅 **Day 1: Arrival & Heritage**\n\n🌅 **Morning:** Arrive at ${destination.name}, settle at hotel\n🌤️ **Afternoon:** Visit ${destination.attractions[0]} and ${destination.attractions[1]}\n🌙 **Evening:** Local food tour, dinner at heritage restaurant`,

        `📅 **Day 2: Deep Cultural Dive**\n\n🌅 **Morning:** Visit ${destination.attractions[2]} and museum\n🌤️ **Afternoon:** Explore ${destination.attractions[3] || destination.highlights[0]}\n🌙 **Evening:** Shop at local markets, farewell dinner`,
      ],
      adventure: [
        `📅 **Day 1: Arrival & Adventure Start**\n\n🌅 **Morning:** Arrive and settle\n🌤️ **Afternoon:** Trek/Activity at ${destination.attractions[0]}\n🌙 **Evening:** Campfire dinner, rest`,

        `📅 **Day 2: Peak Adventure**\n\n🌅 **Early Morning:** Pre-dawn trek\n🌤️ **Full Day:** Rock climbing/Paragliding/Water sports\n🌙 **Evening:** Celebration dinner`,
      ],
    },
    3: {
      culture: [
        `📅 **Day 1: Arrival & Main Heritage Sites**\n\n🌅 **Morning:** Arrive, hotel check-in\n🌤️ **Afternoon:** Visit ${destination.attractions[0]}\n🌙 **Evening:** Explore local markets, dinner`,

        `📅 **Day 2: Deep Cultural Experience**\n\n🌅 **Morning:** Visit ${destination.attractions[1]} and ${destination.attractions[2]}\n🌤️ **Afternoon:** Museum tour, traditional lunch\n🌙 **Evening:** Cultural show or temple visit`,

        `📅 **Day 3: Hidden Gems & Departure**\n\n🌅 **Morning:** Visit ${destination.attractions[3] || "local attractions"}\n🌤️ **Afternoon:** Last-minute shopping & food tasting\n🌙 **Evening:** Depart`,
      ],
      adventure: [
        `📅 **Day 1: Arrival & Setup**\n\n🌅 **Morning:** Arrive, meet guides\n🌤️ **Afternoon:** Equipment check, warm-up trek\n🌙 **Evening:** Team dinner, route planning`,

        `📅 **Day 2: Main Adventure**\n\n🌅 **Early Morning:** Start adventure at ${destination.attractions[0]}\n🌤️ **Full Day:** Peak activities - rock climbing/paragliding/water sports\n🌙 **Evening:** Campfire celebration`,

        `📅 **Day 3: Optional Activity & Departure**\n\n🌅 **Morning:** Leisure activity or second trek\n🌤️ **Afternoon:** Relax, last lunch\n🌙 **Evening:** Depart with memories`,
      ],
      food: [
        `📅 **Day 1: Arrival & Food Introduction**\n\n🌅 **Morning:** Arrive, hotel check-in\n🌤️ **Afternoon:** Street food tour - try local specialties\n🌙 **Evening:** Dinner at top-rated restaurant`,

        `📅 **Day 2: Culinary Deep Dive**\n\n🌅 **Morning:** Cooking class or market tour\n🌤️ **Afternoon:** Lunch at hidden gem restaurants\n🌙 **Evening:** Fine dining experience`,

        `📅 **Day 3: Food Adventure & Departure**\n\n🌅 **Morning:** Last local breakfast\n🌤️ **Afternoon:** Buy local food souvenirs\n🌙 **Evening:** Depart`,
      ],
    },
    4: {
      culture: [
        `📅 **Day 1:** Arrival & main heritage site ${destination.attractions[0]}\n🌙 Evening: Local market exploration`,
        `📅 **Day 2:** Museums & ${destination.attractions[1]} + temple visits\n🌙 Evening: Cultural performance`,
        `📅 **Day 3:** Nearby forts/sites ${destination.attractions[2]} & ${destination.attractions[3]}\n🌙 Evening: Traditional cuisine dinner`,
        `📅 **Day 4:** Hidden gems, shopping, departure\n✈️ Travel back home with memories`,
      ],
    },
    5: {
      culture: [
        `📅 **Day 1:** Arrival & settle at ${destination.name}\n🎯 Main heritage site: ${destination.attractions[0]}`,
        `📅 **Day 2:** Deep museum dive & ${destination.attractions[1]}\n🎯 Cultural immersion activities`,
        `📅 **Day 3:** Explore nearby forts - ${destination.attractions[2]}, ${destination.attractions[3]}\n🎯 Local village visits`,
        `📅 **Day 4:** ${destination.attractions[4] || "Adventure activities"} & food specialties\n🎯 Shopping & local interactions`,
        `📅 **Day 5:** Leisure morning, final sightseeing, departure\n✈️ Return with unforgettable memories`,
      ],
    },
  }

  // Select itinerary based on days and interest
  const primaryInterest = request.interests[0] || "culture"
  const templates = itineraryTemplates[Math.min(request.days, 5)]
  const days = templates[primaryInterest] || templates["culture"]

  // Build itinerary
  let itinerary =
    `✨ **${request.days}-Day ${destination.name} Itinerary** ✨\n` +
    `**Interests:** ${request.interests.join(", ")}\n` +
    `**Budget:** ${request.budget}\n` +
    `**Season:** ${destination.bestSeason}\n\n` +
    `══════════════════════════════════════════\n\n`

  for (let i = 0; i < Math.min(request.days, days.length); i++) {
    itinerary += `${days[i]}\n\n`
  }

  // Add hotels
  itinerary += `🏨 **Hotel Recommendations (${request.budget}):**\n`
  const budgetIndex = request.budget === "budget" ? 0 : request.budget === "luxury" ? 2 : 1
  const selectedHotel = destination.hotels[budgetIndex] || destination.hotels[0]
  itinerary += `• ${selectedHotel}\n`
  if (destination.hotels.length > budgetIndex + 1) {
    itinerary += `• ${destination.hotels[budgetIndex + 1] || destination.hotels[budgetIndex]}\n`
  }

  // Add food recommendations
  itinerary += `\n🍽️ **Must-Try Food:**\n`
  destination.foodSpecialties.slice(0, 3).forEach((food) => {
    itinerary += `• ${food}\n`
  })

  // Add budget breakdown
  const budgetRanges: Record<string, string> = {
    budget: "₹5,000-8,000",
    "mid-range": "₹10,000-20,000",
    luxury: "₹25,000+",
  }

  itinerary += `\n💰 **Budget Breakdown (${request.days} days):**\n`
  itinerary +=
    `• Hotels: ${request.budget === "budget" ? "₹800-1,500/night" : request.budget === "luxury" ? "₹5,000+/night" : "₹2,000-4,000/night"}\n`
  itinerary += `• Food: ${request.budget === "budget" ? "₹300-500/day" : request.budget === "luxury" ? "₹2,000+/day" : "₹800-1,500/day"}\n`
  itinerary += `• Activities: ${request.budget === "budget" ? "₹500-1,000" : request.budget === "luxury" ? "₹3,000+" : "₹1,000-2,000"}\n`
  itinerary += `• **Total Estimated:** ${budgetRanges[request.budget]}\n`

  // Add important tips
  itinerary += `\n📌 **Important Tips:**\n`
  itinerary += `✓ Best Time: ${destination.bestSeason}\n`
  itinerary += `✓ Duration: ${destination.duration}\n`
  itinerary += `✓ Don't Miss: ${destination.highlights.slice(0, 3).join(", ")}\n`
  itinerary += `✓ Weather: ${destination.temperature}\n`
  itinerary += `\n🎉 **Have an amazing trip to ${destination.name}!** 🎉`

  return itinerary
}
