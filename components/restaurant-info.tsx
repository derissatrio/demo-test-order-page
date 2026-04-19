import { ChevronRight } from "lucide-react"

export default function RestaurantInfo() {
  return (
    <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4">
      <div className="mb-2 flex items-start justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Lok Gitew - Hampton Promenade</h2>
          <p className="text-sm text-gray-600">Singaporean & Malaysian Street Food</p>
          <p className="text-xs text-gray-500 mt-1">Open today: 12:00 PM - 10:00 PM</p>
        </div>
        <ChevronRight className="text-gray-400" size={20} />
      </div>
    </div>
  )
}
