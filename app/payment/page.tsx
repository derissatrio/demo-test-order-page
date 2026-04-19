"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { QrCode, User, Mail, MapPin, Store, Utensils, AlertCircle, Truck } from "lucide-react"
import Link from "next/link"
import Header from "@/components/header"
import { useCart } from "@/contexts/cart-context"

export default function PaymentPage() {
  const router = useRouter()
  const { cartItems, cartTotal, clearCart } = useCart()
  const [orderType, setOrderType] = useState<"dine-in" | "takeaway" | null>(null)
  const [customerName, setCustomerName] = useState("")
  const [customerEmail, setCustomerEmail] = useState("")
  const [tableNumber, setTableNumber] = useState("")
  const [showError, setShowError] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const subtotal = cartTotal
  const tax = Math.round(subtotal * 0.1)
  const total = subtotal + tax

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount).replace('Rp', 'Rp.')
  }

  const handlePayNow = () => {
    // Validation
    if (!customerName.trim()) {
      setErrorMessage("Please enter your name")
      setShowError(true)
      return
    }

    if (!orderType) {
      setErrorMessage("Please select an order type")
      setShowError(true)
      return
    }

    if (orderType === "dine-in" && !tableNumber.trim()) {
      setErrorMessage("Please enter your table number")
      setShowError(true)
      return
    }

    // All validations passed, proceed to payment
    // TODO: Send order to backend
    clearCart()
    router.push("/payment/success")
  }

  return (
    <main className="min-h-screen pb-24">
      <Header />

      <div className="mx-auto max-w-md px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <Link href="/cart" className="inline-flex items-center text-xs text-gray-600 hover:text-gray-900">
            <svg className="mr-1 h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Cart
          </Link>
          <h1 className="mt-2 text-lg font-bold text-gray-900">Payment</h1>
        </div>

        {/* Error Alert */}
        {showError && (
          <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-red-900">Please complete required fields</p>
              <p className="text-xs text-red-700 mt-1">{errorMessage}</p>
            </div>
            <button
              onClick={() => setShowError(false)}
              className="text-red-400 hover:text-red-600"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Customer Details */}
        <div className="mb-6 bg-white rounded-lg border border-gray-200 p-4">
          <h2 className="text-sm font-bold text-gray-900 mb-3">Customer Details</h2>

          {/* Name */}
          <div className="mb-3">
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 mb-1">
              <User className="w-3.5 h-3.5" />
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Enter your name"
              className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none ${
                showError && !customerName.trim()
                  ? "border-red-300 focus:border-red-500 bg-red-50"
                  : "border-gray-300 focus:border-lokgitew"
              }`}
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 mb-1">
              <Mail className="w-3.5 h-3.5" />
              Email <span className="text-gray-400 font-normal">(Send Receipt to Email)</span>
            </label>
            <input
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="Enter your email (optional)"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-lokgitew"
            />
          </div>
        </div>

        {/* Order Type */}
        <div className="mb-6 bg-white rounded-lg border border-gray-200 p-4">
          <h2 className="text-sm font-bold text-gray-900 mb-3">
            Order Type <span className="text-red-500">*</span>
          </h2>

          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setOrderType("dine-in")}
              className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                orderType === "dine-in"
                  ? "border-lokgitew bg-lokgitew/5"
                  : showError && !orderType
                  ? "border-red-300 bg-red-50 hover:border-red-400"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <Utensils className={`w-6 h-6 ${orderType === "dine-in" ? "text-lokgitew" : "text-gray-400"}`} />
              <span className={`text-sm font-semibold ${orderType === "dine-in" ? "text-lokgitew" : "text-gray-600"}`}>
                Dine In
              </span>
            </button>

            <button
              onClick={() => setOrderType("takeaway")}
              className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                orderType === "takeaway"
                  ? "border-lokgitew bg-lokgitew/5"
                  : showError && !orderType
                  ? "border-red-300 bg-red-50 hover:border-red-400"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <Store className={`w-6 h-6 ${orderType === "takeaway" ? "text-lokgitew" : "text-gray-400"}`} />
              <span className={`text-sm font-semibold ${orderType === "takeaway" ? "text-lokgitew" : "text-gray-600"}`}>
                Take Away
              </span>
            </button>

            <button
              disabled
              className="flex flex-col items-center gap-2 p-4 rounded-lg border-2 border-gray-100 bg-gray-50 opacity-60 cursor-not-allowed relative"
            >
              <Truck className="w-6 h-6 text-gray-400" />
              <span className="text-sm font-semibold text-gray-400">
                Delivery
              </span>
              <span className="absolute -top-1 -right-1 bg-gray-400 text-white text-[8px] px-1.5 py-0.5 rounded-full">
                Soon
              </span>
            </button>
          </div>

          {/* Table Number for Dine In */}
          {orderType === "dine-in" && (
            <div className="mt-4">
              <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 mb-1">
                <MapPin className="w-3.5 h-3.5" />
                Table Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                placeholder="Enter table number"
                className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none ${
                  showError && orderType === "dine-in" && !tableNumber.trim()
                    ? "border-red-300 focus:border-red-500 bg-red-50"
                    : "border-gray-300 focus:border-lokgitew"
                }`}
              />
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="mb-6 bg-gray-50 rounded-lg p-4">
          <h2 className="text-sm font-bold text-gray-900 mb-3">Order Summary</h2>
          <div className="space-y-2">
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between text-xs text-gray-600">
                <span>{item.name} x{item.quantity}</span>
                <span>Rp.{(item.price * item.quantity).toLocaleString('id-ID')}</span>
              </div>
            ))}
            <div className="flex justify-between text-xs text-gray-600">
              <span>Tax (10%)</span>
              <span>Rp.{tax.toLocaleString('id-ID')}</span>
            </div>
            <div className="border-t border-gray-200 pt-2 mt-2">
              <div className="flex justify-between">
                <span className="font-bold text-sm text-gray-900">Total</span>
                <span className="font-bold text-base text-lokgitew">{formatCurrency(total)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* QRIS Payment */}
        <div className="mb-6">
          <h2 className="text-sm font-bold text-gray-900 mb-3">Scan QRIS to Pay</h2>
          <div className="bg-white rounded-lg border-2 border-lokgitew p-6 text-center">
            <div className="mb-4 flex justify-center">
              <QrCode className="w-32 h-32 text-lokgitew" />
            </div>
            <p className="text-sm font-semibold text-gray-900 mb-1">QRIS Payment</p>
            <p className="text-xs text-gray-600">Scan the QR code using your mobile banking app</p>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Payment Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 z-50">
        <div className="mx-auto max-w-md flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-600">Total Payment</p>
            <p className="text-lg font-bold text-gray-900">{formatCurrency(total)}</p>
          </div>
          <button
            onClick={handlePayNow}
            className="px-6 py-3 bg-lokgitew text-white text-sm font-bold rounded-lg hover:opacity-90 transition-opacity"
          >
            Pay Now
          </button>
        </div>
      </div>
    </main>
  )
}
