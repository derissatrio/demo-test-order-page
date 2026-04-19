"use client"

import Link from "next/link"
import { CheckCircle, Clock, Receipt, Utensils } from "lucide-react"
import Header from "@/components/header"

export default function PaymentSuccessPage() {
  // Mock order data
  const orderData = {
    orderId: "#LG-20250111-1234",
    tableNumber: "15",
    orderTime: "11:30",
    estimatedTime: "15-20 min",
    paymentMethod: "QRIS",
    subtotal: 118000,
    tax: 11800,
    total: 129800,
    items: [
      { name: "CLASSIC LOKLOK SET", qty: 2, price: 35000, options: "Pedas 2 • Panas • Ekstra sauce" },
      { name: "LAKSA SINGAPORE", qty: 1, price: 48000, options: "Tidak Pedas • Panas" },
    ],
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <main className="min-h-screen pb-8">
      <Header />

      <div className="mx-auto max-w-md px-4 py-8">
        {/* Success Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">Payment Successful!</h1>
          <p className="text-sm text-gray-600">Your order is being prepared</p>
        </div>

        {/* Order Info Card */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-gray-600">Order ID</p>
              <p className="text-sm font-bold text-gray-900">{orderData.orderId}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-600">Table</p>
              <p className="text-sm font-bold text-lokgitew">{orderData.tableNumber}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 bg-lokgitew/5 rounded-lg">
            <Clock className="w-4 h-4 text-lokgitew" />
            <div className="flex-1">
              <p className="text-xs text-gray-600">Estimated Time</p>
              <p className="text-sm font-semibold text-gray-900">{orderData.estimatedTime}</p>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <Utensils className="w-4 h-4 text-gray-600" />
            <h2 className="text-sm font-bold text-gray-900">Order Details</h2>
          </div>

          <div className="space-y-3">
            {orderData.items.map((item, index) => (
              <div key={index} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                <div className="flex justify-between items-start mb-1">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{item.options}</p>
                  </div>
                  <div className="text-right ml-2">
                    <p className="text-sm font-semibold text-gray-900">x{item.qty}</p>
                    <p className="text-xs text-gray-600">Rp.{formatCurrency(item.price * item.qty)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Summary */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Receipt className="w-4 h-4 text-gray-600" />
            <h2 className="text-sm font-bold text-gray-900">Payment Summary</h2>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs text-gray-600">
              <span>Subtotal</span>
              <span>Rp.{formatCurrency(orderData.subtotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-600">
              <span>Tax (10%)</span>
              <span>Rp.{formatCurrency(orderData.tax)}</span>
            </div>
            <div className="border-t border-gray-200 pt-2 mt-2">
              <div className="flex justify-between">
                <span className="text-sm font-bold text-gray-900">Total Paid</span>
                <span className="text-sm font-bold text-lokgitew">Rp.{formatCurrency(orderData.total)}</span>
              </div>
            </div>
            <div className="flex justify-between text-xs text-gray-500 pt-1">
              <span>Payment Method</span>
              <span>{orderData.paymentMethod}</span>
            </div>
          </div>
        </div>

        {/* Back to Home Button */}
        <Link href="/" className="w-full py-3 bg-lokgitew text-white text-sm font-bold rounded-lg hover:opacity-90 transition-opacity text-center block">
          Order More
        </Link>
      </div>
    </main>
  )
}
