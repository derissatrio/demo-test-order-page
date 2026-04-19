"use client"

import { useState, useEffect } from "react"
import { Minus, Plus } from "lucide-react"
import ProductDetailModal, { ProductOptions } from "./product-detail-modal"
import { useModal } from "@/contexts/modal-context"
import { useCart } from "@/contexts/cart-context"

interface Product {
  id: number
  name: string
  price: string
  image: string
  description?: string
  hasOptions?: boolean
}

function parsePrice(priceStr: string): number {
  return parseInt(priceStr.replace(/[^\d]/g, '')) || 0
}

export default function ProductCard({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { openModal, closeModal } = useModal()
  const { cartItems, addToCart, updateQuantity, removeFromCart } = useCart()

  const cartItem = cartItems.find(item => item.id === product.id)
  const currentQuantity = cartItem?.quantity || 0

  useEffect(() => {
    setQuantity(currentQuantity)
  }, [currentQuantity])

  const handleAddClick = () => {
    if (product.hasOptions) {
      setIsModalOpen(true)
      openModal()
    } else {
      addToCart({
        id: product.id,
        name: product.name,
        price: parsePrice(product.price),
        image: product.image,
      }, 1)
    }
  }

  const handleAddToCart = (options: ProductOptions) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: parsePrice(product.price),
      image: product.image,
      level: options.level,
      temperature: options.temperature,
      notes: options.notes,
    }, options.quantity)
    closeModal()
    setIsModalOpen(false)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    closeModal()
  }

  const handleDecrease = () => {
    if (currentQuantity > 1) {
      updateQuantity(product.id, currentQuantity - 1)
    } else {
      removeFromCart(product.id)
    }
  }

  const handleIncrease = () => {
    updateQuantity(product.id, currentQuantity + 1)
  }

  return (
    <>
      <div className="rounded-xl bg-white shadow-md overflow-hidden">
        <div className="relative mb-3 overflow-hidden aspect-square">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute left-2 top-2 rounded-full bg-gray-900/90 px-2 py-1 text-xs font-bold text-white backdrop-blur-sm">LG</div>
        </div>
        <div className="px-2 pb-2">
          <h3 className="mb-3 text-sm font-bold text-gray-900">{product.name}</h3>
          <p className="mb-3 text-sm font-bold text-gray-900">{product.price}</p>
          {currentQuantity === 0 ? (
            <button
              onClick={handleAddClick}
              className="w-full rounded-lg border-2 border-lokgitew py-2 text-sm font-bold text-lokgitew hover:bg-lokgitew/10 transition-all"
            >
              Add
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={handleDecrease}
                className="w-8 h-8 rounded-full border-2 border-lokgitew flex items-center justify-center text-lokgitew hover:bg-lokgitew/10 transition-all"
              >
                <Minus size={14} />
              </button>
              <span className="text-sm font-bold text-gray-900 w-8 text-center">{currentQuantity}</span>
              <button
                onClick={handleIncrease}
                className="w-8 h-8 rounded-full border-2 border-lokgitew flex items-center justify-center text-lokgitew hover:bg-lokgitew/10 transition-all"
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>

      {product.hasOptions && (
        <ProductDetailModal
          product={product}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onAddToCart={handleAddToCart}
        />
      )}
    </>
  )
}
