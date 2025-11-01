import React from "react";
import Slider from "react-slick";
// ✅ REQUIRED: Import useNavigate for actual routing
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import {
  FaQuoteLeft,
  FaStar,
  FaBed, // Hotel/Accommodation
  FaUtensils, // Dining/Restaurant
  FaConciergeBell, // Premium Service
} from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Function name: HospitalityHome
export default function HospitalityHome() {
  // 1. Initialize the navigation hook
  const navigate = useNavigate();

  // 2. Single Redirection Function for all clicks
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

  // 🏨 UPDATED Image content for Hotel & Restaurant
  const hotelOfferingsImages = [
    // 1. Luxury Suite/Room
    "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 2. Hotel Lobby/Check-in
    "https://images.pexels.com/photos/1004653/pexels-photo-1004653.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 3. Pool/Spa Area
    "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 4. City View from Room
    "https://images.pexels.com/photos/1018501/pexels-photo-1018501.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 5. Breakfast Buffet
    "https://images.pexels.com/photos/1484646/pexels-photo-1484646.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 6. Fitness Center
    "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  const restaurantMenuImages = [
    // 1. Fine Dining Dish (Plated Food)
    "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 2. Cozy Restaurant Interior
    "https://images.pexels.com/photos/6045100/pexels-photo-6045100.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 3. Cocktails/Drinks
    "https://images.pexels.com/photos/6233596/pexels-photo-6233596.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 4. Chef Preparing Food
    "https://images.pexels.com/photos/2373520/pexels-photo-2373520.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 5. Fresh Bakery/Dessert
    "https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 6. Outdoor/Terrace Dining
    "https://images.pexels.com/photos/3378984/pexels-photo-3378984.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  const eventCateringImages = [
    // 1. Wedding Setup/Event Hall
    "https://images.pexels.com/photos/587741/pexels-photo-587741.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 2. Business Conference/Meeting Room
    "https://images.pexels.com/photos/2451559/pexels-photo-2451559.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 3. Catering Service/Platter
    "https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 4. Private Dining Room
    "https://images.pexels.com/photos/4033246/pexels-photo-4033246.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 5. Festive Banquet Table
    "https://images.pexels.com/photos/5501174/pexels-photo-5501174.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 6. Outdoor Event Setup
    "https://images.pexels.com/photos/1535244/pexels-photo-1535244.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  // Category text is set to Hospitality segments
  const searchCategories = [
    { label: "Book a Room" },
    { label: "Reserve a Table" },
    { label: "Plan an Event" },
  ];

     const [selectedCity, setSelectedCity] = React.useState("Ahmedabad");
      const [showCities, setShowCities] = React.useState(false);

  return (
    <div className="bg-gray-50">
      {/* 🎯 Hero Banner */}
      <section className="relative w-full h-[540px]">
        <img
          // ⭐ UPDATED MAIN BANNER IMAGE (Luxury hotel/restaurant composite)
          src="https://images.pexels.com/photos/164041/pexels-photo-164041.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="hospitality-banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900/60"></div>

        {/* Search Box with Categories above it */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          {/* Title */}
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
            Find the Best Hotels and Homes Near You
          </h2>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base mb-6 max-w-[90%] sm:max-w-[80%]">
            <span className="font-semibold">1K+</span> verified hotels and{" "}
            <span className="font-semibold">500+</span> homes to make your stay comfortable and memorable!
          </p>

          {/* Tabs */}
          <div className="bg-[#00000080] text-white rounded-2xl flex items-center justify-start sm:justify-center gap-4 sm:gap-6 px-4 py-3 w-[95%] sm:w-[85%] md:w-[70%] lg:w-[60%] overflow-x-auto scrollbar-hide">
            {["HOTELS", "HOMES", "RESORTS", "VILLAS", "ONLINE BOOKINGS"].map(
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
                placeholder="Search for hotel, home, or resort"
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

      {/* 🛎️ Our Signature Hospitality (Features) */}
      <section className="relative z-20 -mt-16">
        <div className="relative bg-blue-100 rounded-tl-[80px] rounded-tr-[80px] py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  icon: <FaBed className="text-4xl text-blue-600" />,
                  title: "Luxury Accommodation",
                  text: "Spacious rooms and suites designed for ultimate comfort and relaxation.",
                  bg: "bg-white",
                },
                {
                  icon: <FaUtensils className="text-4xl text-green-600" />,
                  title: "Award-Winning Dining",
                  text: "Experience world-class cuisine crafted by our celebrated master chefs.",
                  bg: "bg-white",
                },
                {
                  icon: <FaConciergeBell className="text-4xl text-pink-600" />,
                  title: "Personalized Service",
                  text: "Our dedicated concierge team is ready to meet your every need, 24/7.",
                  bg: "bg-white",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                  className={`${item.bg} rounded-xl shadow-lg p-8 text-center hover:scale-105 transition cursor-pointer`} // Added cursor-pointer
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
        {/* 🛌 Featured Hotel Offerings */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold mb-4">Featured Hotel Rooms & Amenities</h2>
          <Slider {...categorySlider}>
            {hotelOfferingsImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer" // Added cursor-pointer and redirection
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <img
                    src={img}
                    alt={`hotel room ${id + 1}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold">Deluxe City View Suite {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      Starting from $299/night
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </section>

        {/* 🍽️ Signature Restaurant Menu */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold mb-4">Our Signature Restaurant Menu</h2>
          <Slider {...categorySlider}>
            {restaurantMenuImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer" // Added cursor-pointer and redirection
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <img
                    src={img}
                    alt={`restaurant dish ${id + 1}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold">Chef's Special Entree {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      Price: ${25 + id * 5}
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
            <div
              className="relative h-[280px] rounded-xl overflow-hidden shadow-lg cursor-pointer" // Added cursor-pointer and redirection
              // 🎯 Redirection applied
              onClick={navigateToServiceList}
            >
              <img
                src="https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="banner1"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center p-6">
                <div className="text-white max-w-sm">
                  <h2 className="text-2xl font-bold mb-3">
                    Weekend Getaway Packages
                  </h2>
                  <button
                    className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer" // Added cursor-pointer and specific redirection for button
                    // 🎯 Redirection applied
                    onClick={e => { e.stopPropagation(); navigateToServiceList() }}
                  >
                    See Offers
                  </button>
                </div>
              </div>
            </div>

            <div
              className="relative h-[280px] rounded-xl overflow-hidden shadow-lg cursor-pointer" // Added cursor-pointer and redirection
              // 🎯 Redirection applied
              onClick={navigateToServiceList}
            >
              <img
                src="https://images.pexels.com/photos/1031737/pexels-photo-1031737.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="banner2"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-end p-6">
                <div className="text-right text-white max-w-sm">
                  <h2 className="text-2xl font-bold mb-3">
                    Host Your Next Event
                  </h2>
                  <button
                    className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer" // Added cursor-pointer and specific redirection for button
                    // 🎯 Redirection applied
                    onClick={e => { e.stopPropagation(); navigateToServiceList() }}
                  >
                    Check Venue Availability
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 🥂 Events & Catering Services */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold mb-4">Professional Events & Catering</h2>
          <Slider {...categorySlider}>
            {eventCateringImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer" // Added cursor-pointer and redirection
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <img
                    src={img}
                    alt={`event service ${id + 1}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold">Custom Wedding Package {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      Capacity up to 300 Guests
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </section>

        {/* 📢 Fullwidth Marketing Banner */}
        <section className="py-12">
          <div
            className="relative h-[300px] rounded-xl overflow-hidden shadow-lg cursor-pointer" // Added cursor-pointer and redirection
            // 🎯 Redirection applied
            onClick={navigateToServiceList}
          >
            <img
              src="https://images.pexels.com/photos/3225528/pexels-photo-3225528.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="big-banner"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-start p-10">
              <div className="text-left text-white max-w-md">
                <h2 className="text-3xl font-bold mb-4">
                  Experience the Perfect Stay
                </h2>
                <p className="mb-4">
                  From luxurious bedding to gourmet room service, every detail is crafted for your utmost enjoyment.
                </p>
                <button
                  className="bg-blue-600 px-6 py-2 rounded-lg cursor-pointer" // Added cursor-pointer and specific redirection for button
                  // 🎯 Redirection applied
                  onClick={e => { e.stopPropagation(); navigateToServiceList() }}
                >
                  Book Your Stay Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ⭐ Reviews Section */}
        <section className="py-12">
          <h2 className="text-2xl font-semibold mb-6">Guest Testimonials</h2>
          <Slider {...reviewSlider}>
            {[
              "The suite was breathtaking and the view was incredible. True luxury and unmatched comfort. Five stars!",
              "The restaurant dining was an unforgettable culinary experience. The staff was attentive and the food was perfect.",
              "We hosted our corporate event here, and the catering team handled every detail flawlessly. Highly professional service.",
            ].map((review, id) => (
              <div key={id} className="p-4">
                <div
                  className="bg-purple-100 p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer" // Added cursor-pointer and redirection
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <FaQuoteLeft className="text-blue-600 text-3xl mb-3" />
                  <p className="text-gray-700 mb-4">"{review}"</p>
                  <div className="flex items-center gap-2">
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <FaStar key={i} className="text-yellow-500" />
                      ))}
                  </div>
                  <p className="mt-2 font-semibold">Satisfied Guest {id + 1}</p> {/* Changed Client to Guest */}
                </div>
              </div>
            ))}
          </Slider>
        </section>
      </div>
    </div>
  );
}