export default function Hero() {
  // Full cover image for restaurant
  // This will be configurable from dashboard in the future
  const coverImage = "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80"

  return (
    <div className="relative h-56 overflow-hidden bg-gray-900">
      <img
        src={coverImage}
        alt="Lok Gitew - Singaporean & Malaysian Street Food"
        className="w-full h-full object-cover opacity-90"
      />
      {/* Optional overlay for better text readability if needed in future */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/60 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h2 className="text-2xl font-bold text-white mb-1">Lok Gitew</h2>
        <p className="text-sm text-gray-200">Singaporean & Malaysian Street Food</p>
      </div>
    </div>
  )
}
