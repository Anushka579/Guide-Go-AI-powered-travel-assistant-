"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useRouter, usePathname } from "next/navigation";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await logout();
    router.push("/");
    setIsOpen(false);
  };

  const displayName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "User";
  const displayInitial = displayName.charAt(0).toUpperCase();

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-linear-to-br from-[#FF6B35] to-[#FF8F5C]">
              <span className="text-lg font-bold text-white">G</span>
            </div>
            <span className="hidden text-xl font-bold text-gray-900 sm:inline">
              GuideGo
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden gap-8 md:flex">
            <Link
              href="/"
              className="font-medium text-gray-700 transition hover:text-[#FF6B35]"
            >
              Home
            </Link>
            <Link
              href="/destinations"
              className="font-medium text-gray-700 transition hover:text-[#FF6B35]"
            >
              Destinations
            </Link>
            <Link
              href="/chat"
              className="font-medium text-gray-700 transition hover:text-[#FF6B35]"
            >
              AI Chatbot
            </Link>
            <Link
              href="/about"
              className="font-medium text-gray-700 transition hover:text-[#FF6B35]"
            >
              About
            </Link>
            <Link
              href="/safety"
              className={`font-medium transition ${
                pathname === "/safety"
                  ? "text-yellow-500"
                  : "text-gray-700 hover:text-[#FF6B35]"
              }`}
            >
              Safety
            </Link>
            <Link
              href="/contact"
              className="font-medium text-gray-700 transition hover:text-[#FF6B35]"
            >
              Contact
            </Link>
            {isAuthenticated && !isAdmin && (
              <Link
                href="/dashboard"
                className="font-medium text-gray-700 transition hover:text-[#FF6B35]"
              >
                My Dashboard
              </Link>
            )}
            {isAdmin && (
              <Link
                href="/admin"
                className="font-medium text-gray-700 transition hover:text-[#FF6B35]"
              >
                Admin Panel
              </Link>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="hidden items-center gap-3 md:flex">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-2 px-4 py-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-[#FF6B35] to-[#FF8F5C] text-sm font-bold text-white">
                    {displayInitial}
                  </div>
                  <span className="font-medium text-gray-700">
                    {displayName}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 rounded-lg px-4 py-2 font-medium text-[#FF6B35] transition hover:bg-[#FFF8F0]"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="rounded-lg border border-[#FF6B35] px-6 py-2 font-medium text-[#FF6B35] transition hover:bg-[#FF6B35] hover:text-white"
                >
                  Login
                </Link>
                <Link
                  href="/chat"
                  className="rounded-lg bg-[#FF6B35] px-6 py-2 font-medium text-white transition hover:bg-[#E55A2B]"
                >
                  Start Planning
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 transition hover:bg-gray-100 md:hidden"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="border-t border-gray-200 pb-4 md:hidden">
            <Link
              href="/"
              className="block py-2 font-medium text-gray-700 hover:text-[#FF6B35]"
            >
              Home
            </Link>
            <Link
              href="/destinations"
              className="block py-2 font-medium text-gray-700 hover:text-[#FF6B35]"
            >
              Destinations
            </Link>
            <Link
              href="/chat"
              className="block py-2 font-medium text-gray-700 hover:text-[#FF6B35]"
            >
              AI Chatbot
            </Link>
            <Link
              href="/about"
              className="block py-2 font-medium text-gray-700 hover:text-[#FF6B35]"
            >
              About
            </Link>
            <Link
              href="/safety"
              className={`block py-2 font-medium transition ${
                pathname === "/safety"
                  ? "text-yellow-500"
                  : "text-gray-700 hover:text-[#FF6B35]"
              }`}
            >
              Safety
            </Link>
            <Link
              href="/contact"
              className="block py-2 font-medium text-gray-700 hover:text-[#FF6B35]"
            >
              Contact
            </Link>
            {isAuthenticated && !isAdmin && (
              <Link
                href="/dashboard"
                className="block py-2 font-medium text-gray-700 hover:text-[#FF6B35]"
              >
                My Dashboard
              </Link>
            )}
            {isAdmin && (
              <Link
                href="/admin"
                className="block py-2 font-medium text-gray-700 hover:text-[#FF6B35]"
              >
                Admin Panel
              </Link>
            )}
            <div className="mt-4 flex flex-col gap-2 border-t border-gray-200 pt-4">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center gap-2 px-4 py-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-[#FF6B35] to-[#FF8F5C] text-sm font-bold text-white">
                      {displayInitial}
                    </div>
                    <span className="font-medium text-gray-700">
                      {displayName}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 rounded-lg border border-[#FF6B35] px-4 py-2 text-center font-medium text-[#FF6B35] transition hover:bg-[#FF6B35] hover:text-white"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    className="block rounded-lg border border-[#FF6B35] px-4 py-2 text-center font-medium text-[#FF6B35] transition hover:bg-[#FF6B35] hover:text-white"
                  >
                    Login
                  </Link>
                  <Link
                    href="/chat"
                    className="block rounded-lg bg-[#FF6B35] px-4 py-2 text-center font-medium text-white transition hover:bg-[#E55A2B]"
                  >
                    Start Planning
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
