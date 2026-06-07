"use client"

import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { ArrowRight, MapPin, Sparkles } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"

export function Hero() {
  const router = useRouter()
  const { isAuthenticated } = useAuth()

  const handleChatClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isAuthenticated) {
      e.preventDefault()
      router.push("/auth/login?redirect=/chat")
    }
  }

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-white to-orange-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-[#FF6B35] px-4 py-2 rounded-full">
              <Sparkles size={18} />
              <span className="text-sm font-semibold">AI-Powered Travel Planning</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Explore <span className="text-[#FF6B35]">Maharashtra</span> Like Never Before
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Your personal AI travel assistant. Discover curated itineraries, find the best hotels and restaurants, and
              get real-time guidance for unforgettable experiences across Mumbai, Pune, and Nagpur.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/destinations"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#FF6B35] text-white font-semibold rounded-lg hover:bg-[#E55A2B] transition"
              >
                Explore Destinations
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/chat"
                onClick={handleChatClick}
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-[#FF6B35] font-semibold rounded-lg border-2 border-[#FF6B35] hover:bg-orange-50 transition"
              >
                Chat with GuideGo
                <MapPin size={20} />
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-200">
              <div>
                <p className="text-2xl font-bold text-[#FF6B35]">3</p>
                <p className="text-sm text-gray-600">Destinations</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#FF6B35]">50+</p>
                <p className="text-sm text-gray-600">Itineraries</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#FF6B35]">24/7</p>
                <p className="text-sm text-gray-600">AI Support</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="hidden md:block">
            <div className="relative h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B35]/10 to-[#9D4EDD]/10 rounded-3xl"></div>
              <div className="absolute top-10 right-10 w-40 h-40 bg-[#FF6B35]/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-10 left-10 w-40 h-40 bg-[#004E89]/20 rounded-full blur-3xl"></div>
              <div className="relative h-full flex items-center justify-center">
                <Image
                  src="/maharashtra-map.png"
                  alt="Maharashtra Map"
                  width={400}
                  height={300}
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
