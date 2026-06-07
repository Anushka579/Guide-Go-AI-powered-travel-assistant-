"use client";

import { MapPin, Phone, Mail, Github, Linkedin, Twitter } from "lucide-react"
import { useAuth } from "@/hooks/use-auth";

export function Footer() {
  const { isAdmin } = useAuth();
  return (
    <footer className="bg-gray-900 text-gray-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#FF6B35] to-[#FF8F5C] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <span className="font-bold text-xl">GuideGo</span>
            </div>
            <p className="text-gray-400 text-sm">Your AI-powered travel companion for exploring Maharashtra.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="/" className="hover:text-[#FF6B35] transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/destinations" className="hover:text-[#FF6B35] transition">
                  Destinations
                </a>
              </li>
              <li>
                <a href="/chat" className="hover:text-[#FF6B35] transition">
                  Chat
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-[#FF6B35] transition">
                  About
                </a>
              </li>
              <li>
                <a href="/safety" className="hover:text-[#FF6B35] transition">
                  Safety
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-[#FF6B35] transition">
                  Contact
                </a>
              </li>
              {isAdmin && (
                <li>
                  <a href="/admin" className="hover:text-[#FF6B35] transition">
                    Dashboard
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Information</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-center gap-2 hover:text-[#FF6B35] transition cursor-pointer">
                <MapPin size={16} />
                <a href="https://maps.google.com/?q=https://share.google/doURMfgkByoYQ1JtB" target="_blank" rel="noopener noreferrer">
                  View Location
                </a>
              </li>
              <li className="flex items-center gap-2 hover:text-[#FF6B35] transition cursor-pointer">
                <Phone size={16} />
                <a href="tel:+917304613437">
                  +91 7304 613437
                </a>
              </li>
              <li className="flex items-center gap-2 hover:text-[#FF6B35] transition cursor-pointer">
                <Mail size={16} />
                <a href="mailto:rblbankltd09@gmail.com">
                  rblbankltd09@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#FF6B35] transition"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#FF6B35] transition"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#FF6B35] transition"
              >
                <Github size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">© 2026 GuideGo. All rights reserved.</p>
            <div className="flex gap-6 text-gray-400 text-sm">
              <a href="/privacy" className="hover:text-[#FF6B35] transition">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-[#FF6B35] transition">
                Terms of Service
              </a>
              <a href="/contact" className="hover:text-[#FF6B35] transition">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
