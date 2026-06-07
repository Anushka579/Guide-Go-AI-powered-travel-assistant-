import { maharashtraDestinations, searchDestinations, getAllCities } from "@/lib/maharashtra-destinations"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { type, query } = body

    if (type === "get-all-cities") {
      const cities = getAllCities()
      return Response.json({
        success: true,
        data: cities,
        total: cities.length,
      })
    }

    if (type === "search" && query) {
      const results = searchDestinations(query)
      return Response.json({
        success: true,
        data: results,
        total: results.length,
      })
    }

    if (type === "get-by-name" && query) {
      const destination = maharashtraDestinations.find(
        (d) => d.name.toLowerCase() === query.toLowerCase()
      )
      return Response.json({
        success: !!destination,
        data: destination || null,
      })
    }

    if (type === "get-by-category" && query) {
      const destinations = maharashtraDestinations.filter(
        (d) => d.category.toLowerCase() === query.toLowerCase()
      )
      return Response.json({
        success: true,
        data: destinations,
        total: destinations.length,
      })
    }

    if (type === "get-all") {
      return Response.json({
        success: true,
        data: maharashtraDestinations,
        total: maharashtraDestinations.length,
      })
    }

    return Response.json(
      {
        error: "Invalid request type",
      },
      { status: 400 }
    )
  } catch (error) {
    console.error("Destination API error:", error)
    return Response.json(
      { error: "Failed to process request" },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get("type")
    const query = searchParams.get("q")

    if (type === "all-cities") {
      const cities = getAllCities()
      return Response.json({
        success: true,
        data: cities,
        total: cities.length,
      })
    }

    if (type === "search" && query) {
      const results = searchDestinations(query)
      return Response.json({
        success: true,
        data: results,
        total: results.length,
      })
    }

    if (type === "get" && query) {
      const destination = maharashtraDestinations.find(
        (d) => d.name.toLowerCase() === query.toLowerCase()
      )
      return Response.json({
        success: !!destination,
        data: destination || null,
      })
    }

    if (type === "category" && query) {
      const destinations = maharashtraDestinations.filter(
        (d) => d.category.toLowerCase() === query.toLowerCase()
      )
      return Response.json({
        success: true,
        data: destinations,
        total: destinations.length,
      })
    }

    if (type === "all") {
      return Response.json({
        success: true,
        data: maharashtraDestinations,
        total: maharashtraDestinations.length,
      })
    }

    return Response.json(
      {
        error: "Please specify a valid type parameter",
        examples: [
          "?type=all-cities",
          "?type=search&q=beach",
          "?type=get&q=Mumbai",
          "?type=category&q=Hill+Station",
          "?type=all"
        ],
      },
      { status: 400 }
    )
  } catch (error) {
    console.error("Destination API error:", error)
    return Response.json(
      { error: "Failed to process request" },
      { status: 500 }
    )
  }
}
