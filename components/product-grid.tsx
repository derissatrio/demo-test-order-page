"use client"
import ProductCard from "./product-card"

const products = {
  "loklok": [
    {
      id: 1,
      name: "CLASSIC LOKLOK SET",
      price: "Rp35.000",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80",
      description: "Traditional skewers with signature sauces",
      hasOptions: true,
    },
    {
      id: 2,
      name: "SEAFOOD LOKLOK",
      price: "Rp45.000",
      image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&q=80",
      description: "Prawn, fish balls, and squid skewers",
    },
    {
      id: 3,
      name: "PREMIUM BEEF LOKLOK",
      price: "Rp55.000",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80",
      description: "Premium beef skewers with special sauce",
    },
    {
      id: 4,
      name: "MIXED PLATTER",
      price: "Rp65.000",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80",
      description: "Assorted skewers for sharing",
    },
  ],
  "fusion": [
    {
      id: 5,
      name: "LAKSA SINGAPORE",
      price: "Rp48.000",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80",
      description: "Authentic Singaporean laksa",
    },
    {
      id: 6,
      name: "CHAR KWAY TEOW",
      price: "Rp42.000",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80",
      description: "Stir-fried noodles with cockles",
    },
    {
      id: 7,
      name: "HAINANESE CHICKEN RICE",
      price: "Rp38.000",
      image: "https://images.unsplash.com/photo-1583835746434-cf1534674b41?w=400&q=80",
      description: "Classic poached chicken rice",
    },
    {
      id: 8,
      name: "ROTI JOHN SPECIAL",
      price: "Rp32.000",
      image: "https://images.unsplash.com/photo-1608198093002-ad4e005f1bca?w=400&q=80",
      description: "Singaporean-style sandwich",
    },
  ],
  "sides": [
    {
      id: 9,
      name: "ICED TEH TARIK",
      price: "Rp18.000",
      image: "https://images.unsplash.com/photo-1578899952107-9c390f1af1c7?w=400&q=80",
      description: "Pulled milk tea",
    },
    {
      id: 10,
      name: "CTC CINCAU",
      price: "Rp15.000",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80",
      description: "Grass jelly drink",
    },
    {
      id: 11,
      name: "CURRY PUFF",
      price: "Rp12.000",
      image: "https://images.unsplash.com/photo-1601000938259-9e920024a5a0?w=400&q=80",
      description: "Crispy puff with curry filling",
    },
    {
      id: 12,
      name: "OTOSAN",
      price: "Rp10.000",
      image: "https://images.unsplash.com/photo-1628135899453-61e3178812e6?w=400&q=80",
      description: "Traditional fried snack",
    },
  ],
}

export default function ProductGrid({ activeTab }: { activeTab: string }) {
  const displayProducts = products[activeTab as keyof typeof products] || []

  const getSectionTitle = () => {
    switch (activeTab) {
      case "loklok":
        return "AUTHENTIC LOKLOK"
      case "fusion":
        return "FUSION FAVORITES"
      case "sides":
        return "SIDES & DRINKS"
      default:
        return ""
    }
  }

  return (
    <div>
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase text-gray-600">MENU</p>
        <p className="text-sm font-bold text-gray-900">{getSectionTitle()}</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {displayProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
