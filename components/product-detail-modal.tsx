"use client"

import { useState, useRef } from "react"
import { X, Minus, Plus } from "lucide-react"

interface Product {
  id: number
  name: string
  price: string
  image: string
}

interface ProductDetailModalProps {
  product: Product
  isOpen: boolean
  onClose: () => void
  onAddToCart: (options: ProductOptions) => void
}

export interface ProductOptions {
  level?: string
  temperature?: string
  notes?: string
  quantity: number
}

export default function ProductDetailModal({ product, isOpen, onClose, onAddToCart }: ProductDetailModalProps) {
  const [selectedLevel, setSelectedLevel] = useState<string>("")
  const [selectedTemp, setSelectedTemp] = useState<string>("")
  const [notes, setNotes] = useState<string>("")
  const [quantity, setQuantity] = useState(1)
  const [isDragging, setIsDragging] = useState(false)
  const [startY, setStartY] = useState(0)
  const [currentY, setCurrentY] = useState(0)
  const modalRef = useRef<HTMLDivElement>(null)

  if (!isOpen) return null

  const levels = ["Tidak Pedas", "Pedas 1", "Pedas 2", "Pedas 3", "Pedas 4"]
  const temperatures = ["Panas", "Dingin", "Normal"]

  const handleAddToCart = () => {
    onAddToCart({
      level: selectedLevel,
      temperature: selectedTemp,
      notes,
      quantity,
    })
  }

  // Touch handlers for swipe to close
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true)
    setStartY(e.touches[0].clientY)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return
    const y = e.touches[0].clientY
    setCurrentY(y)
  }

  const handleTouchEnd = () => {
    if (!isDragging) return
    const diff = currentY - startY
    if (diff > 100) {
      onClose()
    }
    setIsDragging(false)
    setCurrentY(0)
  }

  // Click backdrop to close
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const translateY = isDragging ? Math.max(0, currentY - startY) : 0

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  const handleIncrease = () => {
    setQuantity(quantity + 1)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-gray-900/80 animate-in fade-in duration-200"
      onClick={handleBackdropClick}
    >
      <div
        ref={modalRef}
        className="w-full max-w-md bg-white rounded-t-3xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom duration-300"
        style={{
          transform: `translateY(${translateY}px)`,
          transition: isDragging ? 'none' : 'transform 0.3s ease-out',
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between z-10">
          <h2 className="text-lg font-bold text-gray-900">Detail Produk</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <div className="flex gap-4 mb-4">
            <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-gray-900 mb-1">{product.name}</h3>
              <p className="text-lg font-bold text-gray-900">{product.price}</p>
            </div>
          </div>

          {/* Level Selection */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Level Pedas</label>
            <div className="flex flex-wrap gap-2">
              {levels.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold border-2 transition-all ${
                    selectedLevel === level
                      ? "border-lokgitew bg-lokgitew/10 text-lokgitew"
                      : "border-gray-300 text-gray-700 hover:border-gray-400"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Temperature Selection */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Suhu</label>
            <div className="flex gap-2">
              {temperatures.map((temp) => (
                <button
                  key={temp}
                  onClick={() => setSelectedTemp(temp)}
                  className={`flex-1 px-3 py-2 rounded-lg text-xs font-semibold border-2 transition-all ${
                    selectedTemp === temp
                      ? "border-lokgitew bg-lokgitew/10 text-lokgitew"
                      : "border-gray-300 text-gray-700 hover:border-gray-400"
                  }`}
                >
                  {temp}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Catatan Tambahan</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: tanpa bawang, ekstra topping..."
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-lokgitew resize-none"
              rows={3}
            />
          </div>

          {/* Quantity Selector */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Jumlah</label>
            <div className="flex items-center gap-2">
              <button
                onClick={handleDecrease}
                disabled={quantity <= 1}
                className="w-7 h-7 rounded-full border-2 border-lokgitew flex items-center justify-center text-lokgitew hover:bg-lokgitew/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <Minus size={14} />
              </button>
              <span className="text-sm font-bold text-gray-900 w-8 text-center">{quantity}</span>
              <button
                onClick={handleIncrease}
                className="w-7 h-7 rounded-full border-2 border-lokgitew flex items-center justify-center text-lokgitew hover:bg-lokgitew/10 transition-all"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="w-full py-3 bg-lokgitew text-white text-sm font-bold rounded-lg hover:opacity-90 transition-opacity"
          >
            Add Order
          </button>
        </div>
      </div>
    </div>
  )
}
