"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import RestaurantInfo from "@/components/restaurant-info"
import TableNumber from "@/components/table-number"
import MenuTabs from "@/components/menu-tabs"
import ProductGrid from "@/components/product-grid"
import { ProductCardSkeleton } from "@/components/skeleton"
import { useModal } from "@/contexts/modal-context"
import { useCart } from "@/contexts/cart-context"

export default function Home() {
  const [activeTab, setActiveTab] = useState("loklok")
  const [isLoading, setIsLoading] = useState(true)
  const { cartCount, cartTotal } = useCart()
  const { isModalOpen } = useModal()

  useEffect(() => {
    // Simulate initial data loading
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount).replace('Rp', 'Rp.')
  }

  return (
    <div className="min-h-screen pb-24">
      <Header />
      <Hero />
      <div className="px-4 py-6">
        <RestaurantInfo />
        <TableNumber />
        <MenuTabs activeTab={activeTab} onTabChange={setActiveTab} />
        {isLoading ? (
          <div className="grid grid-cols-2 gap-3">
            <ProductCardSkeleton />
            <ProductCardSkeleton />
            <ProductCardSkeleton />
            <ProductCardSkeleton />
          </div>
        ) : (
          <ProductGrid activeTab={activeTab} />
        )}
      </div>

      {/* Floating Cart Bar */}
      {!isModalOpen && cartCount > 0 && (
        <div className="fixed bottom-4 left-0 right-0 z-50 flex justify-center px-4">
          <div className="w-full max-w-md">
            <Link href="/cart" className="block">
              <div className="flex overflow-hidden rounded-xl shadow-lg">
                <div className="flex items-center justify-center px-5 py-3 bg-white relative">
                  <div className="relative">
                    <ShoppingCart className="w-6 h-6 text-lokgitew" />
                    {cartCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-lokgitew text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                        {cartCount}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3 px-4 py-3 flex-1 bg-lokgitew">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-white">Total</span>
                    <span className="text-sm font-bold text-white">{formatCurrency(cartTotal)}</span>
                  </div>
                </div>
                <div className="flex items-center px-4 py-3 bg-lokgitew">
                  <span className="text-sm font-bold text-white">
                    CHECK OUT ({cartCount})
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
