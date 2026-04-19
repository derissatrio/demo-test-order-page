interface CartSummaryProps {
  subtotal: number
  tax: number
  total: number
}

export default function CartSummary({ subtotal, tax, total }: CartSummaryProps) {
  return (
    <div className="bg-white rounded-lg p-4">
      <h2 className="text-sm font-bold text-gray-900 mb-3">Order Summary</h2>

      <div className="space-y-2">
        <div className="flex justify-between text-xs text-gray-600">
          <span>Subtotal</span>
          <span className="font-medium">Rp{subtotal.toLocaleString('id-ID')}</span>
        </div>

        <div className="flex justify-between text-xs text-gray-600">
          <span>Tax (10%)</span>
          <span className="font-medium">Rp{tax.toLocaleString('id-ID')}</span>
        </div>

        <div className="border-t border-gray-200 pt-2 mt-2">
          <div className="flex justify-between">
            <span className="font-bold text-sm text-gray-900">Total</span>
            <span className="font-bold text-base text-lokgitew">
              Rp{total.toLocaleString('id-ID')}
            </span>
          </div>
        </div>
      </div>

      {/* Promo Code Input */}
      <div className="mt-4">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Promo code"
            className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-gray-400"
          />
          <button className="px-4 py-2 text-sm font-semibold text-white rounded bg-lokgitew hover:opacity-90 transition-opacity">
            Apply
          </button>
        </div>
      </div>
    </div>
  )
}
