import React from "react";
import Slider from "react-slick";
// 🚨 REQUIRED: Import useNavigate for actual routing
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import {
  FaQuoteLeft,
  FaStar,
  FaUserCheck, // Certified Stylists/Specialists
  FaCalendarAlt, // Flexible Time Slots
  FaCogs, // Top-Tier Products/Tools
} from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// ⚠️ IMPORTANT: Custom CSS is required to effectively hide the scrollbar for
// react-slick on certain configurations or browsers. Add the following to your
// main CSS file (e.g., index.css or global.css):
/*
.slider-scrollbar-hide .slick-list {
  overflow: hidden !important;
}
.slider-scrollbar-hide .slick-track {
  display: flex !important;
}
*/
// You also already use scrollbar-hide for the tabs, which typically requires a utility:
/*
.scrollbar-hide::-webkit-scrollbar {
    display: none;
}
.scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
}
*/

// Function name: SaloonBeautyHome
export default function SaloonBeautyHome() {
  // Initialize the navigation hook
  const navigate = useNavigate();

  // 🎯 Single Redirection Function for all clicks
  const navigateToServiceList = () => {
    navigate("/servicelist");
  };

  const categorySlider = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      // ✅ This setting ensures only 1 item shows on screens smaller than 480px.
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  const reviewSlider = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [{ breakpoint: 1024, settings: { slidesToShow: 1 } }],
  };

  // 📸 UPDATED Image content for Saloon/Beauty Parlour
  const serviceImages = [
    // 1. Haircut
    "https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 2. Manicure/Nails
    "https://images.pexels.com/photos/3997387/pexels-photo-3997387.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 3. Facial/Skincare
    "https://images.pexels.com/photos/5993073/pexels-photo-5993073.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 4. Hair Colouring
    "https://images.pexels.com/photos/2281267/pexels-photo-2281267.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 5. Makeup
    "https://images.pexels.com/photos/1570779/pexels-photo-1570779.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 6. Hair Styling
    "https://images.pexels.com/photos/6146036/pexels-photo-6146036.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  const treatmentImages = [
    // 1. Hair Spa/Wash
    "https://images.pexels.com/photos/3932738/pexels-photo-3932738.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 2. Pedicure
    "https://images.pexels.com/photos/3932731/pexels-photo-3932731.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 3. Massage/Spa
    "https://images.pexels.com/photos/3932759/pexels-photo-3932759.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 4. Waxing/Body Treatment
    "https://images.pexels.com/photos/6620958/pexels-photo-6620958.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 5. Threading
    "https://images.pexels.com/photos/5431189/pexels-photo-5431189.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 6. Bridal Makeup
    "https://images.pexels.com/photos/6147775/pexels-photo-6147775.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  const productImages = [
    // 1. Hair Product Bottles
    "https://images.pexels.com/photos/4203102/pexels-photo-4203102.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 2. Skincare Bottles
    "https://images.pexels.com/photos/4132039/pexels-photo-4132039.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 3. Makeup items
    "https://images.pexels.com/photos/3373733/pexels-photo-3373733.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 4. Nail polishes
    "https://images.pexels.com/photos/4203173/pexels-photo-4203173.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 5. Combs/Tools
    "https://images.pexels.com/photos/3997382/pexels-photo-3997382.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 6. Perfume/Aromatherapy
    "https://images.pexels.com/photos/4132038/pexels-photo-4132038.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  // Category text is set to Saloon categories
  const searchCategories = [
    { label: "Men's" },
    { label: "Ladies" },
    { label: "Unisex" },
    { label: "Bridal" },
    { label: "Kids" },
  ];
  const [selectedCity, setSelectedCity] = React.useState("Ahmedabad");
  const [showCities, setShowCities] = React.useState(false);

  return (
    <div className="bg-gray-50">
      {/* 🎯 Hero Banner */}
      <section className="relative w-full h-[540px]">
        <img
          // ⭐ UPDATED MAIN BANNER IMAGE (Stylish saloon interior)
          src="https://img.freepik.com/free-vector/beauty-saloon-banner-template_23-2148936322.jpg"
          alt="saloon-banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Search Box with Categories above it */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          {/* Title */}
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
            Find the Best Salons and Beauty Services Near You
          </h2>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base mb-6 max-w-[90%] sm:max-w-[80%]">
            <span className="font-semibold">200+</span> verified salons and{" "}
            <span className="font-semibold">150+</span> beauty professionals to help you look and feel your best!
          </p>

          {/* Tabs - Uses scrollbar-hide to prevent horizontal scrollbar */}
          <div className="bg-[#00000080] text-white rounded-2xl flex items-center justify-start sm:justify-center gap-4 sm:gap-6 px-4 py-3 w-[95%] sm:w-[85%] md:w-[70%] lg:w-[60%] overflow-x-auto scrollbar-hide">
            {["SALONS", "SPA", "HAIRSTYLISTS", "BARBERSHOPS", "ONLINE BOOKINGS"].map(
              (tab, idx) => (
                <button
                  key={idx}
                  className={`flex-shrink-0 pb-1 text-xs sm:text-sm md:text-base font-semibold border-b-2 ${idx === 0
                      ? "border-white text-white"
                      : "border-transparent text-gray-300 hover:text-white hover:border-white"
                    } transition`}
                  onClick={navigateToServiceList}
                >
                  {tab}
                </button>
              )
            )}
          </div>

          {/* Search Bar */}
          <div
            className="relative bg-white shadow-lg flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-[95%] sm:w-[85%] md:w-[70%] lg:w-[60%] p-2 mt-[-1px]
  rounded-b-sm sm:rounded-full"
          >
            {/* City Dropdown */}
            <div className="relative sm:w-40 w-full sm:border-r border-b sm:border-b-0">
              <button
                onClick={() => setShowCities((prev) => !prev)}
                className="flex items-center justify-between w-full px-4 py-2 text-gray-800 font-medium"
              >
                {selectedCity}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`w-4 h-4 text-gray-500 transform transition ${showCities ? "rotate-180" : ""
                    }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {showCities && (
                <div className="absolute top-full left-0 mt-1 w-full bg-white shadow-lg rounded-lg z-30">
                  {["Ahmedabad", "Mumbai", "Delhi", "Bangalore", "Pune"].map((city) => (
                    <div
                      key={city}
                      className="px-4 py-2 text-left hover:bg-gray-100 cursor-pointer text-gray-700"
                      onClick={() => {
                        setSelectedCity(city);
                        setShowCities(false);
                      }}
                    >
                      {city}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Search Input */}
            <div className="flex-1 w-full">
              <input
                type="text"
                placeholder="Search for salon, spa, or stylist"
                className="w-full px-4 py-2 text-gray-700 outline-none border border-gray-200 rounded-md sm:border-none sm:rounded-none"
              />
            </div>

            {/* Search Button */}
            <button
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md sm:rounded-full font-semibold flex items-center justify-center transition w-full sm:w-auto"
              onClick={navigateToServiceList}
            >
              Search
            </button>
          </div>
        </div>

      </section>

      {/* 💇 Our Services (Saloon Features) */}
      <section className="relative z-20 -mt-16">
        <div className="relative bg-blue-50 rounded-tl-[80px] rounded-tr-[80px] py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  icon: <FaUserCheck className="text-4xl text-blue-600" />,
                  title: "Certified Stylists",
                  text: "Consult with highly qualified and experienced beauty professionals.",
                  bg: "bg-white",
                },
                {
                  icon: <FaCalendarAlt className="text-4xl text-green-600" />,
                  title: "Flexible Bookings",
                  text: "Morning, afternoon, or night—book an appointment that fits your schedule.",
                  bg: "bg-white",
                },
                {
                  icon: <FaCogs className="text-4xl text-pink-600" />,
                  title: "Top-Tier Products",
                  text: "We use the latest and best professional-grade beauty products.",
                  bg: "bg-white",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                  className={`${item.bg} rounded-xl shadow-lg p-8 text-center hover:scale-105 transition cursor-pointer`}
                >
                  <div className="mb-4 flex justify-center">{item.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-700">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute -bottom-1 left-0 w-full overflow-hidden leading-[0]">
          <svg
            className="relative block w-full h-16"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            viewBox="0 0 1200 120"
          >
            <path
              d="M0,0 C300,120 900,120 1200,0 L1200,120 L0,120 Z"
              fill="#bfdbfe"
            ></path>
          </svg>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4">
        {/* 💅 Popular Saloon Services (Slider) */}
        <section className="py-10 **slider-scrollbar-hide**">
          <h2 className="text-2xl font-semibold mb-4">Popular Saloon Services</h2>
          <Slider {...categorySlider}>
            {serviceImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <img
                    src={img}
                    alt={`service ${id + 1}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold">Signature Haircut {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      ₹{(id + 1) * 500}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </section>

        {/* ✨ Specialized Beauty Treatments (Slider) */}
        <section className="py-10 **slider-scrollbar-hide**">
          <h2 className="text-2xl font-semibold mb-4">Specialized Beauty Treatments</h2>
          <Slider {...categorySlider}>
            {treatmentImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <img
                    src={img}
                    alt={`treatment ${id + 1}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold">Luxury Facial & Spa {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      ₹{(id + 1) * 1500}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </section>

        {/* 📢 Two Marketing Banners */}
        <section className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative h-[280px] rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://images.pexels.com/photos/3373727/pexels-photo-3373727.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="banner1"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center p-6">
                <div className="text-white max-w-sm">
                  <h2 className="text-2xl font-bold mb-3">
                    Hair Makeover Special
                  </h2>
                  <button
                    className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer"
                    // 🎯 Redirection applied
                    onClick={navigateToServiceList}
                  >
                    View Packages
                  </button>
                </div>
              </div>
            </div>

            <div className="relative h-[280px] rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://images.pexels.com/photos/3865664/pexels-photo-3865664.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="banner2"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-end p-6">
                <div className="text-right text-white max-w-sm">
                  <h2 className="text-2xl font-bold mb-3">
                    Bridal & Party Makeup
                  </h2>
                  <button
                    className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer"
                    // 🎯 Redirection applied
                    onClick={navigateToServiceList}
                  >
                    Book a Consultation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 🛍️ Top-Selling Products (Slider) */}
        <section className="py-10 **slider-scrollbar-hide**">
          <h2 className="text-2xl font-semibold mb-4">Top-Selling Products</h2>
          <Slider {...categorySlider}>
            {productImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <img
                    src={img}
                    alt={`product ${id + 1}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold">Premium Hair Serum {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      ₹{(id + 1) * 800}
                    </p>
                  </div>
              </div>
              </div>
            ))}
          </Slider>
        </section>

        {/* 📢 Fullwidth Marketing Banner */}
        <section className="py-12">
          <div className="relative h-[300px] rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://images.pexels.com/photos/1720815/pexels-photo-1720815.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="big-banner"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-end p-10">
              <div className="text-right text-white max-w-md">
                <h2 className="text-3xl font-bold mb-4">
                  Experience True Pampering
                </h2>
                <p className="mb-4">
                  Indulge in luxury treatments with our expert team and exclusive, high-end products.
                </p>
                <button
                  className="bg-blue-600 px-6 py-2 rounded-lg cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  Book an Appointment
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ⭐ Reviews Section */}
        <section className="py-12">
          <h2 className="text-2xl font-semibold mb-6">What Our Clients Say</h2>
          <Slider {...reviewSlider}>
            {[
              "The best haircut and color I've ever had! The stylist was a true artist.",
              "I highly recommend the deep tissue massage and facial. I felt completely refreshed and pampered.",
              "The scheduling is easy and the products they use are top-notch. A wonderful experience every time.",
            ].map((review, id) => (
              <div key={id} className="p-4">
                <div
                  className="bg-purple-100 p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <FaQuoteLeft className="text-blue-600 text-3xl mb-3" />
                  <p className="text-gray-700 mb-4">
                    "{review}"
                  </p>
                  <div className="flex items-center gap-2">
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <FaStar key={i} className="text-yellow-500" />
                      ))}
                  </div>
                  <p className="mt-2 font-semibold">Client {id + 1}</p>
                </div>
              </div>
            ))}
          </Slider>
        </section>
      </div>
    </div>
  );
}