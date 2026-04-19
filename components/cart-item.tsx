import { Edit } from "lucide-react"

interface CartItemProps {
  item: {
    id: number
    name: string
    price: number
    quantity: number
    image?: string
    level?: string
    temperature?: string
    notes?: string
  }
  onUpdateQuantity: (id: number, quantity: number) => void
  onRemove: (id: number) => void
  onEdit?: (id: number) => void
}

export default function CartItem({ item, onUpdateQuantity, onRemove, onEdit }: CartItemProps) {
  const hasOptions = item.level || item.temperature || item.notes

  return (
    <div className="bg-white rounded-lg p-3 flex gap-3">
      {/* Product Info */}
      <div className="flex-1">
        <div className="flex justify-between items-start gap-2">
          <div className="flex-1">
            <h3 className="font-medium text-sm text-gray-900 leading-tight">{item.name}</h3>
            <p className="text-xs font-semibold mt-1 text-gray-600">
              Rp{item.price.toLocaleString('id-ID')}
            </p>
          </div>
          {hasOptions && onEdit && (
            <button
              onClick={() => onEdit(item.id)}
              className="flex items-center gap-1 text-xs font-semibold text-gray-600 hover:text-gray-900 transition-colors"
            >
              <Edit className="w-3.5 h-3.5" />
              Edit
            </button>
          )}
        </div>

        {/* Options Detail */}
        {hasOptions && (
          <div className="mt-2 text-xs text-gray-600">
            {[item.level, item.temperature, item.notes].filter(Boolean).join(" • ")}
          </div>
        )}

        {/* Quantity Controls */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-400 transition-colors"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </button>

            <span className="text-sm font-medium text-gray-900 min-w-[1.5rem] text-center">
              {item.quantity}
            </span>

            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="w-6 h-6 rounded-full border border-lokgitew flex items-center justify-center hover:opacity-80 transition-colors"
            >
              <svg className="w-3 h-3 text-lokgitew" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-700">
              Rp{(item.price * item.quantity).toLocaleString('id-ID')}
            </span>
            <button
              onClick={() => onRemove(item.id)}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
