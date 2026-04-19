"use client"

import { Menu, Search, ShoppingCart, X, Clock, LogIn, Mail, Lock } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-lokgitew-nav border-b border-gray-800 px-4 py-4">
      <div className="mx-auto flex max-w-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/logo-lokgitew.png"
            alt="Lok Gitew Demo test"
            className="h-8 w-auto"
          />
          <h1 className="text-xl font-bold text-white">Lok Gitew Demo test</h1>
        </Link>
        <div className="flex items-center gap-3">
          <button className="rounded-full bg-gray-800 p-2 text-white hover:bg-gray-700">
            <Search size={18} />
          </button>
          <Link href="/cart" className="relative">
            <button className="rounded-full bg-gray-800 p-2 text-white hover:bg-gray-700">
              <ShoppingCart size={18} />
            </button>
          </Link>
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`rounded-full p-2 transition-colors ${
                isMenuOpen ? "bg-lokgitew text-white" : "bg-gray-800 text-white hover:bg-gray-700"
              }`}
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            {/* Dropdown Menu */}
            {isMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-gray-900 rounded-lg shadow-lg border border-gray-700 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <button
                  onClick={() => {
                    setShowLoginModal(true)
                    setIsMenuOpen(false)
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-white hover:bg-gray-800 transition-colors"
                >
                  <LogIn size={16} />
                  <span>Login as Member</span>
                </button>
                <Link
                  href="/order-history"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-2 text-sm text-white hover:bg-gray-800 transition-colors"
                >
                  <Clock size={16} />
                  <span>Order History</span>
                </Link>
                <hr className="my-2 border-gray-700" />
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-lokgitew hover:bg-gray-800 transition-colors"
                >
                  <span className="text-xs">Guest Mode</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/80 animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white rounded-t-3xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between z-10">
              <h2 className="text-lg font-bold text-gray-900">Login as Member</h2>
              <button
                onClick={() => setShowLoginModal(false)}
                className="p-2 rounded-full hover:bg-gray-100"
              >
                <X size={20} className="text-gray-600" />
              </button>
            </div>

            {/* Login Content */}
            <div className="p-4">
              <p className="text-sm text-gray-600 mb-4">
                Login with your email to access your GitewGang loyalty points and order history!
              </p>

              <div className="mb-4">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-2">
                  <Mail size={14} />
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-lokgitew"
                />
              </div>

              <div className="mb-4">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-2">
                  <Lock size={14} />
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-lokgitew"
                />
              </div>

              <div className="flex justify-between items-center mb-4">
                <label className="flex items-center gap-2 text-xs text-gray-600">
                  <input type="checkbox" className="rounded border-gray-300" />
                  Remember me
                </label>
                <button className="text-xs text-lokgitew hover:underline">
                  Forgot password?
                </button>
              </div>

              <button className="w-full py-3 bg-lokgitew text-white text-sm font-bold rounded-lg hover:opacity-90 transition-opacity">
                Login
              </button>

              <div className="mt-4 text-center">
                <p className="text-xs text-gray-500">
                  Don't have an account?{' '}
                  <button className="text-lokgitew font-semibold hover:underline">
                    Register as GitewGang Member
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
