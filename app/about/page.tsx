"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { MessageCircle, MapPin, Users, Sparkles } from "lucide-react"

export default function AboutPage() {
  const features = [
    {
      icon: MessageCircle,
      title: "AI-Powered Chat",
      description: "Get instant, personalized travel recommendations",
    },
    {
      icon: MapPin,
      title: "Local Expertise",
      description: "Curated itineraries from Maharashtra travel experts",
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Tips and reviews from fellow travelers",
    },
    {
      icon: Sparkles,
      title: "Personalized",
      description: "Tailored suggestions based on your preferences",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Why Choose GuideGo?</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We combine technology with local expertise to create the ultimate travel companion
          </p>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition"
                >
                  <div className="bg-teal-100 rounded-lg p-3 w-fit mb-4">
                    <IconComponent className="text-teal-600" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
