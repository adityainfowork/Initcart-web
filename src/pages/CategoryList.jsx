import React from "react";

const categories = [
  { name: "Men's Fashion", icon: "👔" },
  { name: "Women's Fashion", icon: "👗" },
  { name: "Kid's Fashion", icon: "👕" },
  { name: "Health & Beauty", icon: "💄" },
  { name: "Pet Supplies", icon: "🐾" },
  { name: "Home & Kitchen", icon: "🏠" },
  { name: "Baby & Toddler", icon: "🍼" },
  { name: "Sports & Outdoor", icon: "⚽" },
  { name: "Phone & Gadgets", icon: "📱" },
  { name: "Electronics & Gadgets", icon: "💻" },
  { name: "Groceries & Dailies", icon: "🛒" },
  { name: "Musical Instruments", icon: "🎸" },
  { name: "Gifts & Crafts", icon: "🎁" },
  { name: "Automotive", icon: "🚗" },
  { name: "Digital Products", icon: "💿" },
  { name: "Travel & Luggage", icon: "🧳" },
  { name: "Books & Stationery", icon: "📚" },
];

export default function CategoryList() {
  return (
    <div className="w-full bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title + Search */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
          <div className="mb-4 md:mb-0">
            <h2 className="text-xl font-bold text-gray-800">CATEGORY</h2>
            <p className="text-sm text-gray-500">
              Find your favorite categories
            </p>
          </div>

          {/* Search */}
          <div className="flex items-center border rounded-lg bg-white px-3 py-2 w-full md:w-72">
            <input
              type="text"
              placeholder="Search Categories"
              className="flex-1 outline-none text-sm"
            />
            {/* Search Icon (SVG) */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
              />
            </svg>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition p-6 flex flex-col items-center justify-center text-center cursor-pointer"
            >
              <div className="text-4xl mb-3">{cat.icon}</div>
              <p className="text-sm font-medium text-gray-700">{cat.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
