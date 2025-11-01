import React from "react";

export default function DealOfTheDay() {
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="container mx-auto grid grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="col-span-3 bg-white p-4 rounded-lg shadow">
          {/* Filter Title */}
          <h2 className="font-semibold text-lg mb-4">Filter By</h2>

          {/* Product Type */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">Product Type</label>
            <select className="w-full border rounded-md p-2 text-sm bg-gray-50">
              <option>All</option>
              <option>Men’s Fashion</option>
              <option>Women’s Fashion</option>
              <option>Kid’s Fashion</option>
            </select>
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">Price</label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Min"
                className="w-1/2 border rounded-md p-2 text-sm bg-gray-50"
              />
              <input
                type="number"
                placeholder="Max"
                className="w-1/2 border rounded-md p-2 text-sm bg-gray-50"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Categories</label>
            <ul className="text-sm space-y-2">
              <li className="hover:text-blue-600 cursor-pointer">Men’s Fashion</li>
              <li className="hover:text-blue-600 cursor-pointer">Women’s Fashion</li>
              <li className="hover:text-blue-600 cursor-pointer">Kid’s Fashion</li>
              <li className="hover:text-blue-600 cursor-pointer">Health & Beauty</li>
              <li className="hover:text-blue-600 cursor-pointer">Pet Supplies</li>
              <li className="hover:text-blue-600 cursor-pointer">Home & Kitchen</li>
              <li className="hover:text-blue-600 cursor-pointer">Baby & Toddler</li>
            </ul>
          </div>

          {/* Brands */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">Brands</label>
            <input
              type="text"
              placeholder="Search by brands"
              className="w-full border rounded-md p-2 text-sm bg-gray-50"
            />
            <ul className="mt-3 text-sm space-y-2 max-h-32 overflow-y-auto">
              <li>Keitston (31)</li>
              <li>Electrical Charge (25)</li>
              <li>Global Tech (22)</li>
              <li>UrbanEdge (20)</li>
              <li>Cool Sneakers (19)</li>
            </ul>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="col-span-9">
          {/* Search & Sort */}
          <div className="flex items-center justify-between mb-6">
            <input
              type="text"
              placeholder="Search for items..."
              className="w-1/2 border rounded-md p-2 text-sm bg-gray-50"
            />
            <div className="flex gap-2">
              <select className="border rounded-md p-2 text-sm bg-gray-50">
                <option>Sort by Default</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
              <select className="border rounded-md p-2 text-sm bg-gray-50">
                <option>Filter by Default</option>
                <option>Discounted</option>
                <option>New Arrivals</option>
              </select>
            </div>
          </div>

          {/* Products */}
          <div className="grid grid-cols-4 gap-5">
            {[
              {
                name: "Girls’ Casual Dress",
                price: "$30.00",
                offer: "$27.00",
                discount: "-10%",
                img: "https://via.placeholder.com/150",
              },
              {
                name: "Kids’ Pink Cartoon Dress",
                price: "$26.00",
                offer: "$23.40",
                discount: "-10%",
                img: "https://via.placeholder.com/150",
              },
              {
                name: "Edelbrock Cylinder Head",
                price: "$900.00",
                img: "https://via.placeholder.com/150",
              },
              {
                name: "Combo Trailer Light Set",
                price: "$35.00",
                img: "https://via.placeholder.com/150",
              },
              {
                name: "Waterproof Seat Protector",
                price: "$25.00",
                img: "https://via.placeholder.com/150",
              },
              {
                name: "HP BOSS CRATE ENGINE",
                price: "$2,500.00",
                img: "https://via.placeholder.com/150",
              },
              {
                name: "Car Interior LED Lights",
                price: "$30.00",
                img: "https://via.placeholder.com/150",
              },
              {
                name: "Lug White Spoke Wheel",
                price: "$80.00",
                img: "https://via.placeholder.com/150",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-lg shadow p-3 relative hover:shadow-md transition"
              >
                {item.discount && (
                  <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                    {item.discount}
                  </span>
                )}
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-32 object-cover mb-3 rounded"
                />
                <h3 className="text-sm font-medium leading-tight">{item.name}</h3>
                <div className="mt-2 text-sm">
                  {item.offer ? (
                    <>
                      <span className="line-through text-gray-400 mr-2">{item.price}</span>
                      <span className="text-red-500 font-semibold">{item.offer}</span>
                    </>
                  ) : (
                    <span className="text-gray-800 font-semibold">{item.price}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-8">
            <ul className="flex gap-2 text-sm">
              <li className="px-3 py-1 rounded bg-blue-600 text-white">1</li>
              <li className="px-3 py-1 rounded bg-white shadow hover:bg-gray-50">2</li>
              <li className="px-3 py-1 rounded bg-white shadow hover:bg-gray-50">3</li>
              <li className="px-3 py-1 rounded bg-white shadow">...</li>
              <li className="px-3 py-1 rounded bg-white shadow hover:bg-gray-50">18</li>
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
}
