import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    title: "IPhone 14 Pro Max",
    price: 1149.0,
    img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-22-66f0027e72108.webp",
    rating: 5,
    reviews: 12,
  },
  {
    id: 2,
    title: "Beauty Jelly Lipstick",
    price: 32.0,
    img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-19-66ec01ed63b50.webp",
    rating: 4,
    reviews: 20,
  },
  {
    id: 3,
    title: "Leather Ladies Bag",
    price: 15.0,
    img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-17-66e978a853a80.webp",
    rating: 5,
    reviews: 6,
  },
  {
    id: 4,
    title: "Samsung S24 Ultra",
    price: 1150.0,
    img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-19-66eba8074d784.webp",
    rating: 5,
    reviews: 8,
  },
  {
    id: 5,
    title: "Smart Watch",
    price: 90.0,
    img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-17-66e96c995236e.webp",
    rating: 4,
    reviews: 15,
  },
];

export default function FlashDeal() {
  const [timeLeft, setTimeLeft] = useState({
    days: 828,
    hours: 2,
    minutes: 10,
    seconds: 35,
  });
  const [start, setStart] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);

  // --- Modal States and Constants ---
  const [modalProduct, setModalProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const TRANSITION_DURATION = 300; // ms for modal smooth transition

  // --- SLIDER LOGIC ---

  // Countdown Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) seconds -= 1;
        else if (minutes > 0) {
          minutes -= 1;
          seconds = 59;
        } else if (hours > 0) {
          hours -= 1;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days -= 1;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Responsive items per view
  useEffect(() => {
    const setFromWidth = () => {
      const w = window.innerWidth;
      if (w >= 1280) setItemsPerView(4);
      else if (w >= 1024) setItemsPerView(3);
      else if (w >= 640) setItemsPerView(2);
      else setItemsPerView(1);
    };
    setFromWidth();
    window.addEventListener("resize", setFromWidth);
    return () => window.removeEventListener("resize", setFromWidth);
  }, []);

  // Auto Slide (7 seconds as requested)
  useEffect(() => {
    const id = setInterval(() => setStart((s) => (s + 1) % products.length), 7000); // Changed to 7000ms
    return () => clearInterval(id);
  }, []);

  const visible = useMemo(() => {
    const out = [];
    for (let i = 0; i < itemsPerView; i++) {
      out.push(products[(start + i) % products.length]);
    }
    return out;
  }, [start, itemsPerView]);

  const prev = () => setStart((s) => (s - 1 + products.length) % products.length);
  const next = () => setStart((s) => (s + 1) % products.length);

  // --- MODAL LOGIC & COMPONENT ---

  const openModal = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    setModalProduct(product);
    setTimeout(() => setIsModalOpen(true), 10);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setModalProduct(null), TRANSITION_DURATION);
  };

  // Internal Quick View Modal Component
  const QuickViewModal = () => {
    if (!modalProduct) return null;

    const price = modalProduct.price.toFixed(2);

    // Tailwind classes for smooth transition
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
          {/* Modal Header */}
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900">Quick View: {modalProduct.title}</h3>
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

          {/* Modal Body */}
          <div className="flex gap-6">
            <div className="w-1/2 flex flex-col items-center">
              <img
                src={modalProduct.img}
                alt={modalProduct.title}
                className="w-full h-56 object-contain rounded-lg border border-gray-200"
              />
              {/* Thumbnail Placeholder */}
              <div className="flex gap-2 mt-3">
                <img src={modalProduct.img} className="h-12 w-12 object-cover rounded-md border-2 border-blue-600 cursor-pointer" />
                <img src={modalProduct.img} className="h-12 w-12 object-cover rounded-md border border-gray-300 opacity-60 cursor-pointer" />
              </div>
            </div>

            <div className="w-1/2">
              <p className="text-sm text-gray-500">0 Orders &bull; 0 Wish Listed</p>
              <p className="text-3xl font-semibold text-blue-600 mt-2">${price}</p>

              <div className="flex items-center mt-4 border border-gray-300 w-28 rounded-md">
                <span className="p-1.5 cursor-pointer text-gray-500 hover:text-gray-900">-</span>
                <input type="text" value="1" readOnly className="w-full text-center border-l border-r border-gray-300 py-1.5 text-sm font-medium" />
                <span className="p-1.5 cursor-pointer text-gray-500 hover:text-gray-900">+</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">Total Price: **${price}**</p>

              <div className="flex gap-2 mt-6">
                <button className="flex-1 rounded-lg bg-blue-600 py-2.5 text-white font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-200 text-sm">
                  Add to cart
                </button>
                <button className="flex-1 rounded-lg bg-orange-500 py-2.5 text-white font-semibold hover:bg-orange-600 transition shadow-lg shadow-orange-200 text-sm">
                  Buy now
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

  // --- RENDER SECTION ---

  return (
    // Add 'group' class to the section to enable hover arrows
    <section className="bg-blue-50 rounded-lg p-6 mt-8 shadow-sm group">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-blue-900">FLASH DEAL</h2>
        <Link to="/productlist" className="text-sm text-blue-700 hover:underline">
          View All
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Countdown Timer (Unchanged) */}
        <div className="bg-blue-700 text-white rounded-lg p-6 flex flex-col items-center justify-center w-full lg:w-[340px]">
          <h3 className="text-center font-medium text-sm mb-4 leading-5">
            Hurry Up! The offer is limited. <br />
            Grab while it lasts
          </h3>
          <div className="flex justify-center space-x-3 text-center">
            {Object.entries(timeLeft).map(([key, value]) => (
              <div key={key} className="bg-blue-900 rounded-md p-2">
                <div className="text-xl font-bold">
                  {value.toString().padStart(2, "0")}
                </div>
                <div className="text-[10px] uppercase tracking-wide">{key}</div>
              </div>
            ))}
          </div>
          <div className="w-full h-1 bg-blue-300 mt-4 rounded-full overflow-hidden">
            <div className="bg-white h-1 rounded-full w-3/4"></div>
          </div>
        </div>

        {/* Product Slider Container (Relative for arrow positioning) */}
        <div className="relative flex-1 group/slider"> {/* Added group/slider for specific hover context */}
          <div
            className="grid transition-all duration-300"
            style={{
              gridTemplateColumns: `repeat(${itemsPerView}, minmax(0, 1fr))`,
              gap: "1rem",
            }}
          >
            {visible.map((product) => (
              <Link
                to="/productdetail"
                key={product.id}
                // Add group/card and relative to the card container
                className="bg-white rounded-lg shadow p-4 flex flex-col hover:shadow-lg transition group/card relative"
              >
                {/* 3. Light Blue Overlay for Full Box */}
                <div className="absolute inset-0 rounded-lg bg-blue-100/70 opacity-0 group-hover/card:opacity-100 transition duration-300 pointer-events-none z-10"></div>

                {/* Image and Icon Area */}
                <div className="h-36 flex items-center justify-center overflow-hidden mb-3 relative z-20">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="object-contain h-full w-full transition-transform hover:scale-105"
                  />

                  {/* 1. Eye Icon: Pointer cursor and centered */}
                  <button
                    onClick={(e) => openModal(product, e)}
                    aria-label="Quick View"
                    // Centered, hidden by default, shown on card hover
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover/card:opacity-100 transition duration-300 p-3 rounded-full bg-white text-gray-700 hover:bg-gray-100 shadow-lg cursor-pointer z-30"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="h-6 w-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.009 9.96 7.173.18.529.18.977 0 1.506C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.009-9.96-7.173z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </button>
                </div>

                {/* Product Details (ensure they are above the overlay) */}
                <h4 className="text-sm font-medium text-gray-800 truncate relative z-20">
                  {product.title}
                </h4>
                <div className="text-sm text-gray-600 mt-1 relative z-20">${product.price.toFixed(2)}</div>
                {product.rating > 0 && (
                  <div className="flex items-center mt-1 relative z-20">
                    <div className="text-yellow-400 text-xs mr-1">
                      {"★".repeat(Math.floor(product.rating))}
                    </div>
                    <span className="text-xs text-gray-500">({product.reviews})</span>
                  </div>
                )}
              </Link>
            ))}
          </div>

          {/* Navigation Buttons: Hidden by default, visible on slider container hover (group/slider) */}
          <button
            onClick={prev}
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
            onClick={next}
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
      </div>

      {/* Quick View Modal */}
      <QuickViewModal />

    </section>
  );
}