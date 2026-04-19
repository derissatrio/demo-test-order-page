"use client"

const MenuTabs = ({ onTabChange, activeTab }) => {
  const tabs = [
    { id: "loklok", label: "LOKLOK" },
    { id: "fusion", label: "FUSION FAVORITES" },
    { id: "sides", label: "SIDES & DRINKS" },
  ]

  return (
    <div className="mb-6 border-b border-gray-200">
      <div className="flex gap-6 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`whitespace-nowrap px-2 py-3 text-sm font-bold ${
              activeTab === tab.id ? "border-b-2 border-lokgitew text-gray-900" : "text-gray-600"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default MenuTabs
