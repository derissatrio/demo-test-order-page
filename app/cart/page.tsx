"use client"

import Link from "next/link"
import Header from "@/components/header"
import CartItem from "@/components/cart-item"
import CartSummary from "@/components/cart-summary"
import EmptyCart from "@/components/empty-cart"
import { useCart } from "@/contexts/cart-context"

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart()

  const handleUpdateQuantity = (id: number, newQuantity: number) => {
    updateQuantity(id, newQuantity)
  }

  const handleRemoveItem = (id: number) => {
    removeFromCart(id)
  }

  const editItem = (id: number) => {
    // TODO: Open modal to edit item options
    console.log("Edit item:", id)
  }

  const subtotal = cartTotal
  const tax = Math.round(subtotal * 0.1)
  const total = subtotal + tax

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen">
        <Header />
        <EmptyCart />
      </main>
    )
  }

  return (
    <main className="min-h-screen pb-24">
      <Header />
      <div className="mx-auto max-w-md px-4 py-6">
        {/* Header */}
        <div className="mb-4">
          <Link href="/" className="inline-flex items-center text-xs text-gray-600 hover:text-gray-900">
            <svg className="mr-1 h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Menu
          </Link>
          <h1 className="mt-2 text-lg font-bold text-gray-900">Your Cart</h1>
          <p className="text-xs text-gray-600">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}</p>
        </div>

        {/* Cart Items */}
        <div className="space-y-3 mb-4">
          {cartItems.map(item => (
            <CartItem
              key={item.id}
              item={item}
              onUpdateQuantity={handleUpdateQuantity}
              onRemove={handleRemoveItem}
              onEdit={editItem}
            />
          ))}
        </div>

        {/* Cart Summary */}
        <CartSummary
          subtotal={subtotal}
          tax={tax}
          total={total}
        />
      </div>

      {/* Fixed Bottom Payment Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 z-50">
        <div className="mx-auto max-w-md flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-600">Total Payment</p>
            <p className="text-lg font-bold text-gray-900">Rp.{total.toLocaleString('id-ID')}</p>
          </div>
          <Link href="/payment" className="px-6 py-3 bg-lokgitew text-white text-sm font-bold rounded-lg hover:opacity-90 transition-opacity">
            Continue to payment
          </Link>
        </div>
      </div>
    </main>
  )
}
