// ServiceSegmentSlider.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import realEstateIcon from "../assets/service-icon/realestate.png";
import gymIcon from "../assets/service-icon/gym.png";
import saloonIcon from "../assets/service-icon/saloon.png";
import travelIcon from "../assets/service-icon/travel-agency.png";
import financeIcon from "../assets/service-icon/finance.png";
import techIcon from "../assets/service-icon/tech-industry.png";
import hotelIcon from "../assets/service-icon/hotel-resturant.png";
import healthcareIcon from "../assets/service-icon/healthcare.png";
import educationIcon from "../assets/service-icon/education.png";
import professionalIcon from "../assets/service-icon/professional.png";
import workplaceIcon from "../assets/service-icon/workplace.png";
const services = [
  { id: 1, title: "Real Estate", keyword: "real estate,house", path: "/realestatehome", img: realEstateIcon },
  { id: 2, title: "Gym", keyword: "gym,fitness", path: "/gymhome", img: gymIcon },
  { id: 3, title: "Saloon", keyword: "salon,beauty", path: "/saloonhome", img: saloonIcon },
  { id: 4, title: "Travel Agency", keyword: "travel,holiday", path: "/travelhome", img: travelIcon },
  { id: 5, title: "Finance", keyword: "finance,money", path: "/financehome", img: financeIcon },
  { id: 6, title: "Tech Industry", keyword: "technology,startup", path: "/techindustryhome", img: techIcon },
  { id: 7, title: "Hotel & Restaurant", keyword: "hotel,restaurant", path: "/hotelhome", img: hotelIcon },
  { id: 8, title: "Healthcare", keyword: "healthcare,hospital", path: "/helthcarehome", img: healthcareIcon },
  { id: 9, title: "Education", keyword: "education,school", path: "/educationhome", img: educationIcon },
  { id: 10, title: "Professional", keyword: "professional,office", path: "/professionalhome", img: professionalIcon },
  { id: 11, title: "Work Place", keyword: "coworking,office", path: "/workplacehome", img: workplaceIcon },
];

function svgPlaceholder(title, size = 200) {
  const initials = title
    .split(" ")
    .map((s) => s[0] || "")
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const bg = "#f1f5f9";
  const fg = "#475569";
  const fontSize = Math.round(size / 3.5);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 ${size} ${size}'>
    <rect width='100%' height='100%' fill='${bg}'/>
    <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial, Helvetica, sans-serif' font-size='${fontSize}' fill='${fg}'>${initials}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function ServiceSegmentSlider() {
  const navigate = useNavigate();
  const [itemsPerView, setItemsPerView] = useState(6);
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
    for (let i = 0; i < itemsPerView; i += 1) {
      out.push(services[(start + i) % services.length]);
    }
    return out;
  }, [start, itemsPerView]);

  const prev = () => setStart((s) => (s - 1 + services.length) % services.length);
  const next = () => setStart((s) => (s + 1) % services.length);

  // Slower auto-slide interval (8 seconds)
  useEffect(() => {
    const id = setInterval(() => setStart((s) => (s + 1) % services.length), 8000);
    return () => clearInterval(id);
  }, []);

  const getUnsplashUrl = (keyword) =>
    `https://source.unsplash.com/featured/300x300/?${encodeURIComponent(keyword)}`;

  return (
    <section className="mt-10 overflow-hidden">
      <div className="flex items-center justify-between mb-4 px-2 sm:px-4">
        <h2 className="text-lg font-semibold text-gray-900">Our Services</h2>
        <button
          onClick={() => navigate("/servicehome")}
          className="text-sm text-blue-600 hover:text-blue-700 cursor-pointer"
        >
          View all
        </button>
      </div>

      {/* **Main Slider Group (group/slider) for navigation arrows** */}
      <div className="relative w-full overflow-hidden px-2 sm:px-4 group/slider">
        <div
          className="grid transition-all duration-300 ease-in-out py-5"
          style={{
            gridTemplateColumns: `repeat(${itemsPerView}, minmax(0, 1fr))`,
            gap: "1.5rem",
          }}
        >
          {visible.map((s) => (
            <div
              key={s.id}
              /* **Individual Card Group (group/card) for card effects** */
              className="text-center cursor-pointer group/card transform transition duration-300 hover:-translate-y-2"
              onClick={() => navigate(s.path)}
            >
              {/* Card Container */}
              <div className="relative mx-auto h-28 w-28 md:h-36 md:w-36 rounded-full ring-1 ring-gray-200 bg-white shadow-md flex items-center justify-center transition-all duration-300 group-hover/card:shadow-xl group-hover/card:ring-blue-300 group-hover/card:scale-[1.03]">
                <img
                  src={s.img || getUnsplashUrl(s.keyword)}
                  alt={s.title}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover rounded-full transition-transform duration-700 ease-out group-hover/card:brightness-110 group-hover/card:scale-105"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    // fallback to Unsplash first
                    e.currentTarget.src = getUnsplashUrl(s.keyword);
                    // then fallback to Picsum and finally SVG
                    setTimeout(() => {
                      if (!e.currentTarget.complete || e.currentTarget.naturalWidth === 0) {
                        e.currentTarget.src = `https://picsum.photos/seed/service-${s.id}/300/300`;
                      }
                    }, 2000);
                    setTimeout(() => {
                      if (!e.currentTarget.complete || e.currentTarget.naturalWidth === 0) {
                        e.currentTarget.src = svgPlaceholder(s.title, 300);
                      }
                    }, 4000);
                  }}
                />

                {/* Soft hover glow effect */}
                {/* **Use group-hover/card: for glow effect** */}
                <div className="absolute inset-0 rounded-full opacity-0 group-hover/card:opacity-20 bg-blue-400 transition duration-500"></div>
              </div>

              <div className="mt-3 text-sm font-medium text-gray-800 truncate mx-auto">
                {s.title}
              </div>
              <button
                className="mt-2 px-3 py-1 text-xs bg-blue-600 text-white rounded-full hover:bg-blue-700 transition cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(s.path);
                }}
              >
                Inquiry Now
              </button>
            </div>
          ))}
        </div>

        {/* Navigation buttons */}
        {/* **Use group-hover/slider: to show/hide arrows** */}
        <button
          onClick={prev}
          aria-label="Previous"
          className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow border border-gray-200 transition-opacity duration-300 opacity-0 group-hover/slider:opacity-100 hover:bg-gray-100 z-10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="1.5"
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        {/* **Use group-hover/slider: to show/hide arrows** */}
        <button
          onClick={next}
          aria-label="Next"
          className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow border border-gray-200 transition-opacity duration-300 opacity-0 group-hover/slider:opacity-100 hover:bg-gray-100 z-10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="1.5"
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </section>
  );
}