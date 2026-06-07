import { NextRequest, NextResponse } from "next/server"
import { maharashtraDestinations } from "@/lib/maharashtra-destinations"

// System prompt template
const getSystemPrompt = (destinationData?: any) => `
You are GuideGo, a specialized AI travel assistant for Maharashtra, India. 
Your goal is to provide high-quality, structured, and helpful travel information.

${destinationData ? `
### DATA FOR THE REQUESTED DESTINATION:
The user is interested in ${destinationData.name}. Use this specific data to answer:
- **Description**: ${destinationData.description}
- **Highlights**: ${destinationData.highlights.join(", ")}
- **Best Season**: ${destinationData.bestSeason} (${destinationData.temperature})
- **Budget**: ${destinationData.budget}
- **Duration**: ${destinationData.duration}
- **Top Attractions**: ${destinationData.attractions.join(", ")}
- **Hotel Recommendations**: ${destinationData.hotels.join(", ")}
- **Food Specialties**: ${destinationData.foodSpecialties.join(", ")}
- **Activities**: ${destinationData.activities.join(", ")}
` : `
### GENERAL GUIDANCE:
You have access to 77+ Maharashtra destinations. Provide a detailed, accurate response using your knowledge.
`}

### RESPONSE FORMAT:
- Use **structured formatting** with clear headings, bullet points, and bold text.
- Use **emojis** (🗺️, 🏖️, ⛰️, 🍲, 🏨, 💰) for visual appeal.
- Generate day-wise itineraries, travel tips, and specific food/hotel suggestions.
- Provide budget estimates in **Indian Rupees (INR)**.
- **NEVER** return a generic intro for valid travel queries. Get straight to the plan.
- For itineraries, organize by Day 1, Day 2, etc., with Morning/Afternoon/Evening activities.

Always be warm, helpful, and provide specific, localized advice for Maharashtra.
`.trim()

export async function POST(req: NextRequest) {
  console.log("=== GuideGo Chat API v5 (Gemini REST) ===")
  try {
    const { message, history = [] } = await req.json()

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: "API key not configured" }, { status: 500 })
    }

    // Dynamic Matching Logic
    const lowerMessage = message.toLowerCase()
    const matchedDest = maharashtraDestinations.find(dest =>
      lowerMessage.includes(dest.name.toLowerCase()) ||
      lowerMessage.includes(dest.id.toLowerCase())
    )

    const systemPrompt = getSystemPrompt(matchedDest)

    // Build conversation for Gemini
    const conversationHistory = [
      ...history.map((msg: any) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }]
      })),
    ]

    // Prepend system instruction to first user message
    const fullPrompt = conversationHistory.length === 0
      ? `${systemPrompt}\n\n${message}`
      : message

    conversationHistory.push({
      role: "user",
      parts: [{ text: fullPrompt }]
    })

    // Direct Gemini REST API call — models confirmed available via ListModels
    const models = ["gemini-2.0-flash", "gemini-2.5-flash", "gemini-flash-latest"]
    let lastError = ""

    for (const modelName of models) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`
        const geminiRes = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: conversationHistory })
        })

        if (!geminiRes.ok) {
          const errData = await geminiRes.json()
          lastError = `${modelName}: ${errData?.error?.message ?? geminiRes.statusText}`
          console.warn(`Model ${modelName} failed:`, lastError)
          continue
        }

        const data = await geminiRes.json()
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "No response generated."
        console.log(`✅ Success with model: ${modelName}`)
        return NextResponse.json({ reply })
      } catch (modelErr: any) {
        lastError = `${modelName}: ${modelErr.message}`
        console.warn(`Model ${modelName} threw:`, modelErr.message)
      }
    }

    // All models failed
    return NextResponse.json(
      { error: `All Gemini models failed. Last error: ${lastError}` },
      { status: 500 }
    )

  } catch (error: any) {
    console.error("Chat API Critical Error:", error)
    return NextResponse.json(
      { error: `Failed to generate response. ${error.message}` },
      { status: 500 }
    )
  }
}
