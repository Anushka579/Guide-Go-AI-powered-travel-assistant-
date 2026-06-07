"use client"

import { Star, Users, MapPin, Award } from "lucide-react"

export function TrustSection() {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Delhi",
      rating: 5,
      text: "GuideGo made planning my Mumbai trip incredibly easy. The AI assistant understood exactly what I wanted!",
    },
    {
      name: "Priya Singh",
      location: "Bangalore",
      rating: 5,
      text: "The itineraries are so well-curated. Saved me hours of research. Highly recommend!",
    },
    {
      name: "Amit Patel",
      location: "Ahmedabad",
      rating: 5,
      text: "Outstanding experience! The chatbot recommendations for restaurants in Pune were spot-on.",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Trusted by Travelers</h2>
          <p className="text-xl text-gray-600">Join thousands of happy explorers who've used GuideGo</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">"{testimonial.text}"</p>
              <div>
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            { icon: Users, label: "Active Users", value: "5K+" },
            { icon: MapPin, label: "Destinations", value: "3" },
            { icon: Award, label: "Itineraries", value: "50+" },
            { icon: Star, label: "Avg Rating", value: "4.9" },
          ].map((item, idx) => (
            <div key={idx} className="text-center">
              <item.icon className="text-[#FF6B35] mx-auto mb-2" size={32} />
              <p className="text-2xl font-bold text-gray-900">{item.value}</p>
              <p className="text-gray-600 text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
