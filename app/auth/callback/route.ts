import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { origin } = new URL(request.url)
  // OAuth callback is not supported - redirect to home
  return NextResponse.redirect(`${origin}/`)
}
