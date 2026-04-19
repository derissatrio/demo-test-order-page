"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Header from "@/components/header"
import { CheckCircle2, Clock, CreditCard, User, Receipt } from "lucide-react"
import { OrderHistorySkeleton } from "@/components/skeleton"

// Mock order history data
const orderHistory = [
  {
    id: "#LG-20250111-1234",
    date: "11 Jan 2025",
    time: "11:30",
    customerName: "John Doe",
    customerEmail: "john@example.com",
    items: [
      { name: "CLASSIC LOKLOK SET", qty: 2, options: "Pedas 2 • Panas" },
      { name: "LAKSA SINGAPORE", qty: 1, options: "Tidak Pedas • Panas" },
    ],
    subtotal: 118000,
    tax: 11800,
    total: 129800,
    status: "completed",
    orderType: "Dine In",
    tableNumber: "15",
    paymentMethod: "QRIS",
  },
  {
    id: "#LG-20250110-9876",
    date: "10 Jan 2025",
    time: "19:45",
    customerName: "Jane Smith",
    customerEmail: "jane@example.com",
    items: [
      { name: "CHAR KWAY TEOW", qty: 1, options: "Pedas 1 • Panas" },
    ],
    subtotal: 42000,
    tax: 4200,
    total: 46200,
    status: "completed",
    orderType: "Take Away",
    paymentMethod: "QRIS",
  },
  {
    id: "#LG-20250108-5432",
    date: "8 Jan 2025",
    time: "13:20",
    customerName: "John Doe",
    customerEmail: "john@example.com",
    items: [
      { name: "PREMIUM BEEF LOKLOK", qty: 3, options: "Pedas 3 • Panas • Ekstra sauce" },
      { name: "ICED TEH TARIK", qty: 2, options: "Dingin • Less sugar" },
    ],
    subtotal: 201000,
    tax: 20100,
    total: 221100,
    status: "completed",
    orderType: "Dine In",
    tableNumber: "12",
    paymentMethod: "QRIS",
  },
]

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function OrderHistoryPage() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => setIsLoading(false), 700)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="mx-auto max-w-md px-4 py-6">
          {/* Header Skeleton */}
          <div className="mb-6 space-y-2">
            <div className="h-6 bg-gray-200 rounded w-32 animate-pulse" />
            <div className="h-4 bg-gray-200 rounded w-16 animate-pulse" />
          </div>

          {/* Order List Skeleton */}
          <div className="space-y-4">
            <OrderHistorySkeleton />
            <OrderHistorySkeleton />
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <Header />

      <div className="mx-auto max-w-md px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-lg font-bold text-gray-900">Order History</h1>
          <p className="text-sm text-gray-600 mt-1">{orderHistory.length} orders</p>
        </div>

        {/* Order List */}
        <div className="space-y-4">
          {orderHistory.map((order) => (
            <div key={order.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              {/* Order Header */}
              <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs font-semibold text-lokgitew">{order.id}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {order.date} at {order.time}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-green-600">
                    <CheckCircle2 size={14} />
                    <span className="text-xs font-semibold">Completed</span>
                  </div>
                </div>
              </div>

              {/* Order Details */}
              <div className="p-4">
                {/* Customer Info */}
                <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-100">
                  <User size={14} className="text-gray-500" />
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-900">{order.customerName}</p>
                    {order.customerEmail && (
                      <p className="text-xs text-gray-500">{order.customerEmail}</p>
                    )}
                  </div>
                </div>

                {/* Order Type & Table */}
                <div className="flex items-center gap-3 mb-3 pb-3 border-b border-gray-100">
                  <div className="flex items-center gap-1 text-xs text-gray-600">
                    <Clock size={12} />
                    <span>{order.orderType}</span>
                  </div>
                  {order.tableNumber && (
                    <>
                      <span className="text-gray-300">•</span>
                      <span className="text-xs text-gray-600">Table {order.tableNumber}</span>
                    </>
                  )}
                </div>

                {/* Items */}
                <div className="space-y-2 mb-3">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{item.options}</p>
                      </div>
                      <span className="text-xs text-gray-600 ml-2">x{item.qty}</span>
                    </div>
                  ))}
                </div>

                {/* Payment Details */}
                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Receipt size={14} className="text-gray-500" />
                    <p className="text-xs font-semibold text-gray-900">Payment Details</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>Subtotal</span>
                      <span>Rp.{formatCurrency(order.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>Tax (10%)</span>
                      <span>Rp.{formatCurrency(order.tax)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-600 pt-1 border-t border-gray-200 mt-1">
                      <span className="flex items-center gap-1">
                        <CreditCard size={10} />
                        {order.paymentMethod}
                      </span>
                      <span className="font-semibold text-gray-900">Rp.{formatCurrency(order.total)}</span>
                    </div>
                  </div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                  <span className="text-sm font-bold text-gray-900">Total Paid</span>
                  <span className="text-sm font-bold text-lokgitew">Rp.{formatCurrency(order.total)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State (if no orders) */}
        {orderHistory.length === 0 && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <Clock className="w-8 h-8 text-gray-400" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">No Orders Yet</h2>
            <p className="text-sm text-gray-600 mb-6">You haven't placed any orders yet.</p>
            <Link
              href="/"
              className="inline-block px-6 py-2 bg-lokgitew text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              Browse Menu
            </Link>
          </div>
        )}
      </div>
    </main>
  )
}
