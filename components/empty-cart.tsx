import Link from "next/link"

export default function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-16">
      {/* Empty Cart Icon */}
      <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <svg
          className="w-10 h-10 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      </div>

      <h2 className="text-base font-bold text-gray-900 mb-1">Your cart is empty</h2>
      <p className="text-xs text-gray-600 text-center mb-6">
        Looks like you haven't added any items to your cart yet.
      </p>

      <Link
        href="/"
        className="px-6 py-2 text-sm font-semibold text-white rounded-lg bg-lokgitew transition-colors hover:opacity-90"
      >
        Browse Menu
      </Link>
    </div>
  )
}
