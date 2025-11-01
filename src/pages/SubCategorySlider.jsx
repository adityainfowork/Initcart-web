import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

const items = Array.from({ length: 16 }).map((_, i) => ({
  id: i + 1,
  title: [
    "Men's Fashion",
    "Women's Fashion",
    "Kid's Fashion",
    "Health & Beauty",
    "Pet Supplies",
    "Home & Kitchen",
    "Baby & Toddler",
    "Sports & Outdoor",
    "Phones",
    "Electronics",
    "Books",
    "Grocery",
  ][i % 12],
  img: `https://picsum.photos/seed/sub${i}/300/300`,
}));

export default function SubCategorySlider() {
  const [itemsPerView, setItemsPerView] = useState(5);
  const [start, setStart] = useState(0);

  useEffect(() => {
    const setFromWidth = () => {
      const w = window.innerWidth;
      if (w >= 1280) setItemsPerView(7);
      else if (w >= 1024) setItemsPerView(6);
      else if (w >= 768) setItemsPerView(3);
      else setItemsPerView(2);
    };
    setFromWidth();
    window.addEventListener("resize", setFromWidth);
    return () => window.removeEventListener("resize", setFromWidth);
  }, []);

  useEffect(() => setStart(0), [itemsPerView]);

  const visible = useMemo(() => {
    const out = [];
    for (let i = 0; i < itemsPerView; i += 1)
      out.push(items[(start + i) % items.length]);
    return out;
  }, [start, itemsPerView]);

  const prev = () => setStart((s) => (s - 1 + items.length) % items.length);
  const next = () => setStart((s) => (s + 1) % items.length);

  // Increased auto-slide interval to 7000ms (7 seconds)
  useEffect(() => {
    const id = setInterval(() => setStart((s) => (s + 1) % items.length), 7000); 
    return () => clearInterval(id);
  }, []);

  return (
    <section className="mt-10 overflow-hidden">
      <div className="flex items-center justify-between mb-4 px-2 md:px-0">
        <h2 className="text-lg font-semibold text-gray-900">Categories</h2>
        <Link
          to="/productlist"
          className="text-sm text-blue-600 hover:text-blue-700"
        >
          View all
        </Link>
      </div>

      {/* Added 'group/sub' class for hover-only navigation arrows */}
      <div className="relative overflow-hidden group/sub"> 
        <div
          className="grid transition-all duration-300 ease-in-out py-5"
          style={{
            gridTemplateColumns: `repeat(${itemsPerView}, minmax(0, 1fr))`,
            gap: "1.75rem",
          }}
        >
          {visible.map((it) => (
            <Link
              to="/productdetail"
              key={it.id}
              className="text-center group cursor-pointer"
            >
              <div className="mx-auto h-28 w-28 md:w-36 md:h-36 rounded-full ring-1 ring-gray-200 bg-white shadow-sm overflow-hidden relative transform transition duration-300 group-hover:scale-105 group-hover:shadow-md">
                <img
                  src={it.img}
                  alt={it.title}
                  className="h-full w-full object-cover group-hover:opacity-90 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-300"></div>
              </div>
              <div className="mt-3 w-28 text-sm font-medium text-gray-700 truncate mx-auto group-hover:text-blue-600 transition">
                {it.title}
              </div>
            </Link>
          ))}
        </div>

        {/* Prev Button - now hidden by default and shown on group-hover/sub */}
        <button
          onClick={prev}
          aria-label="Previous"
          className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow border border-gray-200 transition-opacity duration-300 opacity-0 group-hover/sub:opacity-100 hover:bg-gray-50 z-10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="1.5"
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
        </button>

        {/* Next Button - now hidden by default and shown on group-hover/sub */}
        <button
          onClick={next}
          aria-label="Next"
          className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow border border-gray-200 transition-opacity duration-300 opacity-0 group-hover/sub:opacity-100 hover:bg-gray-50 z-10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="1.5"
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}