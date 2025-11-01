import React, { useState } from "react";
import { Link } from "react-router-dom";

const latestProducts = [
  {
    id: 1,
    name: "Edelbrock Cylinder Head",
    price: 900,
    oldPrice: 1200,
    img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-22-66f0027e72108.webp",
  },
  {
    id: 2,
    name: "Combo Trailer Light Set",
    price: 35,
    oldPrice: 50,
    img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-22-66f0027e72108.webp",
  },
  {
    id: 3,
    name: "Waterproof Seat Protector",
    price: 25,
    oldPrice: 40,
    img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-22-66f0027e72108.webp",
  },
  {
    id: 4,
    name: "HP BOSS CRATE ENGINE",
    price: 2500,
    oldPrice: 2800,
    img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-22-66f0027e72108.webp",
  },
  {
    id: 5,
    name: "Car Interior LED Lights",
    price: 30,
    oldPrice: 45,
    img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-22-66f0027e72108.webp",
  },
  {
    id: 6,
    name: "Lug White Spoke Wheel",
    price: 80,
    oldPrice: 110,
    img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-22-66f0027e72108.webp",
  },
  {
    id: 7,
    name: "Storage Large Tool Box",
    price: 60,
    oldPrice: 85,
    img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-22-66f0027e72108.webp",
  },
  {
    id: 8,
    name: "Daily Maintenance Tools",
    price: 50,
    oldPrice: 70,
    img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-22-66f0027e72108.webp",
  },
];

const calculateDiscount = (oldPrice, newPrice) => {
  if (oldPrice <= 0) return "0%";
  const discount = Math.round(((oldPrice - newPrice) / oldPrice) * 100);
  return `-${discount}%`;
};

const Deal = () => {
  const [modalProduct, setModalProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const TRANSITION_DURATION = 300;

  const openModal = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    setModalProduct(product);
    // Open modal after a tiny delay to allow transition
    setTimeout(() => setIsModalOpen(true), 10);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    // Wait for the transition to finish before clearing product state
    setTimeout(() => setModalProduct(null), TRANSITION_DURATION);
  };

  // --- Quick View Modal Component ---
  const QuickViewModal = () => {
    if (!modalProduct) return null;

    const price = modalProduct.price.toFixed(2);
    const discount = calculateDiscount(modalProduct.oldPrice, modalProduct.price);

    const backdropClass = `fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300 ${isModalOpen ? 'opacity-100' : 'opacity-0'} ${isModalOpen ? 'bg-black/40' : 'bg-black/0'}`;
    const modalContentClass = `w-11/12 max-w-2xl rounded-lg bg-white p-6 shadow-2xl transition-all duration-300 transform ${isModalOpen ? 'scale-100 translate-y-0' : 'scale-90 translate-y-4'}`;

    return (
      <div
        className={backdropClass}
        onClick={closeModal}
      >
        <div
          className={modalContentClass}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900">Quick View: {modalProduct.name}</h3>
            <button
              onClick={closeModal}
              className="p-1 rounded-full text-gray-400 hover:text-gray-700 transition"
              aria-label="Close modal"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex gap-6">
            <div className="w-1/2 flex flex-col items-center">
              <img
                src={modalProduct.img}
                alt={modalProduct.name}
                className="w-full h-56 object-contain rounded-lg border border-gray-200"
              />
            </div>

            <div className="w-1/2">
              <p className="text-sm text-gray-500">Discount: <span className="text-blue-600 font-medium">{discount}</span></p>
              <p className="text-3xl font-semibold text-blue-600 mt-2">${price}</p>

              <div className="flex items-center mt-4 border border-gray-300 w-28 rounded-md">
                <span className="p-1.5 cursor-pointer text-gray-500 hover:text-gray-900">-</span>
                <input type="text" value="1" readOnly className="w-full text-center border-l border-r border-gray-300 py-1.5 text-sm font-medium" />
                <span className="p-1.5 cursor-pointer text-gray-500 hover:text-gray-900">+</span>
              </div>

              <div className="flex gap-2 mt-6">
                <button className="flex-1 rounded-md bg-orange-500 py-2 text-white font-medium hover:bg-orange-600 transition text-sm">
                  Buy now
                </button>
                <button className="flex-1 rounded-md bg-blue-600 py-2 text-white font-medium hover:bg-blue-700 transition text-sm">
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };


  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-4 gap-6 bg-gray-50">
        {/* Deal of the Day Section */}
        <div className="rounded-xl p-5 shadow-md flex flex-col items-center border border-blue-500">
          <h2 className="text-sm font-bold text-white bg-blue-600 px-3 py-1 rounded-md mb-4">
            DEAL OF THE DAY
          </h2>
          <div className="relative w-44 h-44">
            <img
              src="https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-23-66f14cd31f0d8.webp"
              alt="Necklace Set"
              className="w-full h-full object-cover rounded-md"
            />
            <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-md">
              -30%
            </span>
          </div>
          <h3 className="mt-4 text-center text-gray-800 font-medium">
            Exquisite 18K White Gold Diamond Necklace Set
          </h3>
          <div className="mt-2 text-center">
            <p className="text-gray-400 line-through">$2,400.00</p>
            <p className="text-lg font-bold text-gray-800">$1,680.00</p>
          </div>
          <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-md cursor-pointer">
            Grab This Deal
          </button>
        </div>

        {/* Latest Products Section */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Latest Products</h2>
            <Link to="/productlist" className="text-sm text-blue-700 hover:underline">
              View All
            </Link>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {latestProducts.map((product) => (
              <Link
                key={product.id}
                to={`/productdetail`}
                className="bg-gray-50 p-3 rounded-lg shadow-sm hover:shadow-lg hover:border-blue-300 transition block group/card relative" // Added relative and group/card
              >
                {/* Blue Overlay on hover */}
                <div className="absolute inset-0 rounded-lg bg-blue-100/70 opacity-0 group-hover/card:opacity-100 transition duration-300 pointer-events-none z-10"></div>

                {/* Product Image and Quick View Icon Container */}
                <div className="w-full h-32 flex items-center justify-center overflow-hidden relative z-20">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain group-hover/card:scale-105 transition-transform duration-300"
                  />

                  {/* Quick View Eye Icon (Visible on hover) */}
                  <button
                    onClick={(e) => openModal(product, e)}
                    aria-label="Quick View"
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover/card:opacity-100 transition duration-300 p-3 rounded-full bg-white text-gray-700 hover:bg-gray-100 shadow-lg cursor-pointer z-30"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="h-6 w-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.009 9.96 7.173.18.529.18.977 0 1.506C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.009-9.96-7.173z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </button>
                </div>

                {/* Product Name */}
                <h3 className="mt-3 text-sm font-medium text-gray-800 text-center group-hover/card:text-blue-600 relative z-20">
                  {product.name.length > 18
                    ? product.name.slice(0, 18) + "..."
                    : product.name}
                </h3>

                {/* Prices */}
                <div className="flex justify-center items-center gap-2 mt-1 relative z-20">
                  <p className="text-gray-400 line-through text-sm">
                    ${product.oldPrice.toFixed(2)}
                  </p>
                  <p className="text-lg font-semibold text-gray-900">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Render Quick View Modal */}
        {modalProduct && <QuickViewModal />}
      </div>
      {/* 📢 Two Marketing Banners */}
      <section className="py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative  rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://6valley.6amtech.com/storage/app/public/banner/2024-09-17-66e93e57302e0.webp"
              alt="banner1"
              className="w-full h-full object-cover"
            />

          </div>

          <div className="relative rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://6valley.6amtech.com/storage/app/public/banner/2024-09-17-66e93e3a45e66.webp"
              alt="banner2"
              className="w-full h-full object-cover"
            />

          </div>
        </div>
      </section>
    </>
  );
};

export default Deal;