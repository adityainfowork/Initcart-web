import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";

const electronicsProducts = [
  {
    id: 101,
    title: "iPhone 14 Pro Max 256GB",
    oldPrice: 1099.0,
    newPrice: 999.0,
    discount: "-9%",
    img: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=400&q=80",
    description: "The latest smartphone with a powerful A16 Bionic chip and a stunning pro-motion display."
  },
  {
    id: 102,
    title: "MacBook Pro M2 13-inch",
    oldPrice: 1499.0,
    newPrice: 1299.0,
    discount: "-13%",
    img: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=400&q=80",
    description: "Unleash extreme power and performance with the M2 chip. Perfect for professionals."
  },
  {
    id: 103,
    title: "Samsung Galaxy Tab S8",
    oldPrice: 799.0,
    newPrice: 649.0,
    discount: "-19%",
    img: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=400&q=80",
    description: "A premium Android tablet with S Pen support and a vibrant AMOLED screen."
  },
  {
    id: 104,
    title: "Sony WH-1000XM5 ANC",
    oldPrice: 399.0,
    newPrice: 349.0,
    discount: "-13%",
    img: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=400&q=80",
    description: "Industry-leading noise cancellation and crystal-clear calls."
  },
  {
    id: 105,
    title: "Dell XPS 13 Laptop",
    oldPrice: 1199.0,
    newPrice: 999.0,
    discount: "-17%",
    img: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=400&q=80",
    description: "Stunning display and a powerful, compact design."
  },
  {
    id: 106,
    title: "Xiaomi 12T Pro Smartphone",
    oldPrice: 699.0,
    newPrice: 599.0,
    discount: "-14%",
    img: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=400&q=80",
    description: "High-performance smartphone with an ultra-clear camera."
  },
];

export default function ElectronicsDeals() {
  const [start, setStart] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);

  const [modalProduct, setModalProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const TRANSITION_DURATION = 300;

  useEffect(() => {
    const updateItemsPerView = () => {
      const w = window.innerWidth;
      if (w >= 1280) setItemsPerView(4);
      else if (w >= 1024) setItemsPerView(3);
      else if (w >= 640) setItemsPerView(2);
      else setItemsPerView(1);
    };
    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  useEffect(() => {
    // Autoplay logic - loop through the products
    const id = setInterval(
      () => setStart((s) => (s + 1) % electronicsProducts.length),
      7000
    );
    return () => clearInterval(id);
  }, []);

  const visibleProducts = useMemo(() => {
    const out = [];
    for (let i = 0; i < itemsPerView; i++) {
      out.push(electronicsProducts[(start + i) % electronicsProducts.length]);
    }
    return out;
  }, [start, itemsPerView]);

  const prevProduct = () =>
    setStart((s) => (s - 1 + electronicsProducts.length) % electronicsProducts.length);
  const nextProduct = () =>
    setStart((s) => (s + 1) % electronicsProducts.length);

  // --- MODAL LOGIC ---

  const openQuickViewModal = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    setModalProduct(product);
    setTimeout(() => setIsModalOpen(true), 10);
  };

  const closeQuickViewModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setModalProduct(null), TRANSITION_DURATION);
  };

  // Quick View Modal Component
  const QuickViewModal = () => {
    if (!modalProduct) return null;

    const price = modalProduct.newPrice.toFixed(2);

    const backdropClass = `fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300 ${isModalOpen ? 'opacity-100' : 'opacity-0'} ${isModalOpen ? 'bg-black/40' : 'bg-black/0'}`;
    const modalContentClass = `w-11/12 max-w-2xl rounded-lg bg-white p-6 shadow-2xl transition-all duration-300 transform ${isModalOpen ? 'scale-100 translate-y-0' : 'scale-90 translate-y-4'}`;

    return (
      <div
        className={backdropClass}
        onClick={closeQuickViewModal}
      >
        <div
          className={modalContentClass}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900">Quick View: {modalProduct.title}</h3>
            <button
              onClick={closeQuickViewModal}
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
                alt={modalProduct.title}
                className="w-full h-56 object-contain rounded-lg border border-gray-200"
              />
              <div className="flex gap-2 mt-3">
                <img src={modalProduct.img} alt="Thumbnail 1" className="h-12 w-12 object-cover rounded-md border-2 border-blue-600 cursor-pointer" />
                <img src={modalProduct.img} alt="Thumbnail 2" className="h-12 w-12 object-cover rounded-md border border-gray-300 opacity-60 cursor-pointer" />
              </div>
            </div>

            <div className="w-1/2">
              <p className="text-sm text-gray-500">54 Orders &bull; 12 Wish Listed</p>
              <p className="text-3xl font-semibold text-blue-600 mt-2">${price}</p>
              <p className="text-sm text-gray-600 mt-2">{modalProduct.description}</p>


              <div className="flex items-center mt-4 border border-gray-300 w-28 rounded-md">
                <span className="p-1.5 cursor-pointer text-gray-500 hover:text-gray-900">-</span>
                <input type="text" value="1" readOnly className="w-full text-center border-l border-r border-gray-300 py-1.5 text-sm font-medium" />
                <span className="p-1.5 cursor-pointer text-gray-500 hover:text-gray-900">+</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">Total Price: **${price}**</p>

              <div className="flex gap-2 mt-6">
                <button className="flex-1 rounded-md bg-orange-500 py-2 text-white font-medium hover:bg-orange-600 transition text-sm">
                  Buy now
                </button>
                <button className="flex-1 rounded-md bg-blue-600 py-2 text-white font-medium hover:bg-blue-700 transition text-sm">
                  Add to cart
                </button>
                <button className="p-3 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50 transition" aria-label="Add to wishlist">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };


  return (
    <section className="bg-white rounded-lg p-6 mt-8 shadow-lg group">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Top Electronics Deals</h2>
       
        </div>
        <Link
          to="/productlist"
          className="text-sm text-blue-700 hover:underline"
        >
          View All 
        </Link>
      </div>

      {/* Slider Container */}
      <div className="relative flex-1 overflow-hidden group/slider">
        <div
          className="grid transition-all duration-300"
          style={{
            gridTemplateColumns: `repeat(${itemsPerView}, minmax(0, 1fr))`,
            gap: "1rem",
          }}
        >
          {visibleProducts.map((product) => (
            <Link
              key={product.id}
              to={`/productdetail/${product.id}`}
              className="relative bg-white border border-gray-200 rounded-lg shadow-sm p-4 flex flex-col hover:shadow-lg hover:border-blue-300 transition group/card"
            >
              {/* Blue Overlay on hover */}
              <div className="absolute inset-0 rounded-lg bg-blue-100/70 opacity-0 group-hover/card:opacity-100 transition duration-300 pointer-events-none z-10"></div>

              {/* Discount Badge (Now Blue) */}
              <span className="absolute top-2 left-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded z-21">
                {product.discount}
              </span>

              {/* Product Image and Quick View Icon */}
              <div className="h-40 w-full flex items-center justify-center overflow-hidden mb-3 relative z-20 rounded-md">
                <img
                  src={product.img}
                  alt={product.title}
                  className="object-contain h-full w-full transition-transform group-hover/card:scale-105"
                />

                {/* Quick View Eye Icon */}
                <button
                  onClick={(e) => openQuickViewModal(product, e)}
                  aria-label="Quick View"
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover/card:opacity-100 transition duration-300 p-3 rounded-full bg-white text-gray-700 hover:bg-gray-100 shadow-lg cursor-pointer z-30"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="h-6 w-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.009 9.96 7.173.18.529.18.977 0 1.506C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.009-9.96-7.173z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
              </div>

              {/* Product Info */}
              <h4 className="text-sm font-medium text-gray-800 truncate relative z-20">
                {product.title}
              </h4>
              <div className="mt-1 text-sm relative z-20">
                <span className="line-through text-gray-400 mr-2">
                  ${product.oldPrice.toFixed(2)}
                </span>
                <span className="font-bold text-gray-800">
                  ${product.newPrice.toFixed(2)}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Navigation Buttons (Now Blue, visible on slider container hover) */}
        <button
          onClick={prevProduct}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white rounded-full p-2 shadow hover:bg-blue-700 opacity-0 group-hover/slider:opacity-100 transition duration-300 z-40"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextProduct}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white rounded-full p-2 shadow hover:bg-blue-700 opacity-0 group-hover/slider:opacity-100 transition duration-300 z-40"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {modalProduct && <QuickViewModal />}

    </section>
  );
}