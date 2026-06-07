"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Shield, AlertCircle, Heart, Cloud, Wallet, Lock, ChevronDown } from "lucide-react";
import { Footer } from "@/components/footer";

export default function SafetyPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const emergencyNumbers = [
    { label: "Police", number: "100" },
    { label: "Ambulance", number: "102 / 108" },
    { label: "Fire", number: "101" },
    { label: "Women Helpline", number: "181" },
    { label: "Tourist Helpline", number: "1363" },
    { label: "Road Accident", number: "1073" },
  ];

  const safetyGuidelines = [
    {
      title: "General Safety",
      icon: AlertCircle,
      tips: [
        "Carry a copy of important documents",
        "Stay aware of your surroundings",
        "Travel in groups when possible",
        "Keep emergency contacts saved",
      ],
    },
    {
      title: "Transportation Safety",
      icon: Shield,
      tips: [
        "Use registered taxis and auto-rickshaws",
        "Wear seatbelts in cars",
        "Avoid traveling alone late at night",
        "Share your location with someone you trust",
      ],
    },
    {
      title: "Health & Wellness",
      icon: Heart,
      tips: [
        "Stay hydrated and drink purified water",
        "Use insect repellent",
        "Carry basic medications",
        "Get travel insurance",
      ],
    },
    {
      title: "Weather Precautions",
      icon: Cloud,
      tips: [
        "Check weather forecasts regularly",
        "Be cautious during monsoon season",
        "Use sunscreen and protective clothing",
        "Stay indoors during extreme weather",
      ],
    },
    {
      title: "Money & Valuables",
      icon: Wallet,
      tips: [
        "Keep valuables in hotel safe",
        "Use ATMs in well-lit areas",
        "Don't carry large amounts of cash",
        "Be aware of pickpockets in crowded areas",
      ],
    },
    {
      title: "Digital Safety",
      icon: Lock,
      tips: [
        "Use VPN on public WiFi",
        "Keep passwords confidential",
        "Enable two-factor authentication",
        "Avoid sharing sensitive information online",
      ],
    },
  ];

  const faqs = [
    {
      question: "Is Maharashtra safe for solo travelers?",
      answer:
        "Yes, Maharashtra is generally safe for solo travelers. Popular destinations like Mumbai, Pune, and Aurangabad see many solo visitors. However, it's important to take standard precautions such as informing someone of your itinerary, avoiding unpopulated areas after dark, and being aware of your surroundings. Solo female travelers should be extra cautious and consider traveling in groups during late hours.",
    },
    {
      question: "What should I do in case of a medical emergency?",
      answer:
        "In case of a medical emergency, you can dial 102 or 108 for ambulance services. Major cities have good hospitals with English-speaking staff. It's recommended to have travel insurance that covers medical emergencies. Keep a list of nearby hospitals and clinics. For minor issues, pharmacies are widely available and can provide basic medical advice.",
    },
    {
      question: "Are there areas I should avoid?",
      answer:
        "While Maharashtra is generally safe, it's best to avoid isolated areas, especially after dark. Be cautious in very crowded areas where pickpockets operate. Some remote areas may have limited infrastructure. Stick to established tourist routes and avoid political demonstrations. Always check with your hotel or local authorities about safe areas to visit.",
    },
    {
      question: "How can I stay safe during monsoon season?",
      answer:
        "During monsoon (June-September), exercise caution near waterfalls and beaches due to strong currents. Avoid traveling in heavy rainfall. Roads can become slippery and flooding is possible. Wear waterproof clothing and use proper footwear. Check weather updates regularly. Avoid traveling through flooded areas, no matter how shallow they appear.",
    },
    {
      question: "What precautions should I take at beaches?",
      answer:
        "Always swim in designated swimming areas and avoid swimming alone. Be aware of tide timings and currents. Use reef-safe sunscreen and protective swimwear. Avoid valuables on the beach. Be cautious of water sports equipment and vendors. Avoid deserted beaches, especially after sunset. Never leave belongings unattended.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="w-full bg-gradient-to-b from-teal-600 via-teal-500 to-teal-400 pt-32 pb-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-center text-center">
            {/* Shield Icon */}
            <div className="mb-6 rounded-2xl bg-white/20 p-6 backdrop-blur-sm">
              <Shield size={64} className="text-white" strokeWidth={1.5} />
            </div>

            {/* Heading */}
            <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl md:text-6xl">
              Travel Safety Guide
            </h1>

            {/* Subtext */}
            <p className="mx-auto max-w-2xl text-lg text-white/90 sm:text-xl">
              Essential tips and information to ensure a safe and enjoyable trip across Maharashtra
            </p>
          </div>
        </div>
      </section>

      {/* Emergency Numbers Section */}
      <section className="w-full bg-red-50/50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          {/* Title */}
          <h2 className="mb-2 flex items-center gap-3 text-2xl font-bold text-red-600">
            <AlertCircle size={28} />
            Emergency Numbers
          </h2>

          {/* Emergency Numbers Grid */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {emergencyNumbers.map((item, index) => (
              <div
                key={index}
                className="rounded-full bg-white px-4 py-3 text-center shadow-sm"
              >
                <p className="text-sm font-medium text-gray-700">{item.label}</p>
                <p className="text-lg font-bold text-red-600">{item.number}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Guidelines Section */}
      <section className="w-full py-16">
        <div className="mx-auto max-w-6xl px-6">
          {/* Section Header */}
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-gray-900">Safety Guidelines</h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Follow these guidelines to stay safe and make the most of your Maharashtra journey
            </p>
          </div>

          {/* Guidelines Cards Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {safetyGuidelines.map((guide, index) => {
              const IconComponent = guide.icon;
              return (
                <div
                  key={index}
                  className="rounded-2xl bg-white p-6 shadow-lg transition-transform duration-300 hover:shadow-xl"
                >
                  {/* Icon */}
                  <div className="mb-4 inline-flex rounded-lg bg-orange-100 p-3">
                    <IconComponent size={24} className="text-orange-600" />
                  </div>

                  {/* Title */}
                  <h3 className="mb-4 text-xl font-bold text-gray-900">{guide.title}</h3>

                  {/* Tips List */}
                  <ul className="space-y-3">
                    {guide.tips.map((tip, tipIndex) => (
                      <li key={tipIndex} className="flex gap-3">
                        <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-orange-500" />
                        <span className="text-sm text-gray-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full bg-gray-100 py-16">
        <div className="mx-auto max-w-6xl px-6">
          {/* Section Header */}
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Common safety questions answered by travel experts
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300"
              >
                {/* Question Button */}
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left hover:bg-gray-50"
                >
                  <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                  <ChevronDown
                    size={24}
                    className={`flex-shrink-0 text-gray-600 transition-transform duration-300 ${
                      expandedFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Answer Section */}
                {expandedFaq === index && (
                  <div className="border-t border-gray-200 px-6 py-4">
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
