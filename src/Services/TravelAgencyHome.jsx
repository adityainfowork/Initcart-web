import React from "react";
import Slider from "react-slick";
// 🚨 REQUIRED: Import useNavigate for actual routing
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi"; // Retained for a dedicated search icon in the main button
import {
  FaQuoteLeft,
  FaStar,
  FaPlane, // New icon for Global Destinations
  FaCalendarCheck, // New icon for Flexible Booking
  FaRoute, // New icon for Personalized Itineraries
} from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Function name: TravelAgencyHome
export default function TravelAgencyHome() {
  // Initialize the navigation hook
  const navigate = useNavigate();

  // 🎯 Single Redirection Function for all clicks
  const navigateToServiceList = () => {
    // In a real application, you would pass a category/search term/ID here,
    // e.g., navigate(`/servicelist?category=${categoryName}`);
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

  // ✈️ UPDATED Image content for Travel Agency
  const destinationImages = [
    // 1. Tropical Beach (Bali/Maldives)
    "https://images.pexels.com/photos/1483323/pexels-photo-1483323.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 2. European City (Paris/Rome)
    "https://images.pexels.com/photos/2108845/pexels-photo-2108845.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 3. Mountains/Adventure (Nepal/Switzerland)
    "https://images.pexels.com/photos/1796715/pexels-photo-1796715.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 4. US Cityscape (New York/Chicago)
    "https://images.pexels.com/photos/2422588/pexels-photo-2422588.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 5. Desert/Historical (Egypt/Dubai)
    "https://images.pexels.com/photos/2033983/pexels-photo-2033983.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 6. Wildlife Safari (Africa)
    "https://images.pexels.com/photos/706503/pexels-photo-706503.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  const packageImages = [
    // 1. Family Vacation
    "https://images.pexels.com/photos/386009/pexels-photo-386009.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 2. Honeymoon/Romantic
    "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 3. Solo Backpacker
    "https://images.pexels.com/photos/2693212/pexels-photo-2693212.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 4. Cruise/Sea Travel
    "https://images.pexels.com/photos/4006124/pexels-photo-4006124.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 5. Business Trip/MICE
    "https://images.pexels.com/photos/3771830/pexels-photo-3771830.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 6. All-Inclusive Luxury
    "https://images.pexels.com/photos/450597/pexels-photo-450597.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  const travelEssentialsImages = [
    // 1. Travel Gadgets
    "https://images.pexels.com/photos/3807662/pexels-photo-3807662.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 2. Luggage/Suitcases
    "https://images.pexels.com/photos/6686131/pexels-photo-6686131.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 3. Guidebooks/Maps
    "https://images.pexels.com/photos/632470/pexels-photo-632470.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 4. Cameras/Photography
    "https://images.pexels.com/photos/2583852/pexels-photo-2583852.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 5. Comfortable Travel Wear
    "https://images.pexels.com/photos/3624388/pexels-photo-3624388.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 6. Camping Gear
    "https://images.pexels.com/photos/2422265/pexels-photo-2422265.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  // Category text is set to Travel types - not used directly in the current markup, but useful for context
  // const searchCategories = [
  //   { label: "Flights" },
  //   { label: "Hotels" },
  //   { label: "Tours" },
  //   { label: "Cruises" },
  //   { label: "Rentals" },
  // ];

  const [selectedCity, setSelectedCity] = React.useState("Ahmedabad");
  const [showCities, setShowCities] = React.useState(false);

  return (
    <div className="bg-gray-50">
      {/* 🎯 Hero Banner */}
      <section className="relative w-full h-[540px]">
        <img
          // ⭐ UPDATED MAIN BANNER IMAGE (Airplane taking off over water)
          src="https://images.pexels.com/photos/3889885/pexels-photo-3889885.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="travel-banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900/40"></div>

        {/* Search Box with Categories above it */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          {/* Title */}
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
            Find the Best Travel Agencies and Tour Services Near You
          </h2>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base mb-6 max-w-[90%] sm:max-w-[80%]">
            <span className="font-semibold">300+</span> verified travel agencies and{" "}
            <span className="font-semibold">150+</span> tour services to make your trips unforgettable!
          </p>

          {/* Tabs */}
          <div className="bg-[#00000080] text-white rounded-2xl flex items-center justify-start sm:justify-center gap-4 sm:gap-6 px-4 py-3 w-[95%] sm:w-[85%] md:w-[70%] lg:w-[60%] overflow-x-auto scrollbar-hide">
            {["Flights", "Hotels", "Tours", "Cruises", "Online Bookings"].map(
              (tab, idx) => (
                <button
                  key={idx}
                  className={`flex-shrink-0 pb-1 text-xs sm:text-sm md:text-base font-semibold border-b-2 ${
                    idx === 0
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
                  className={`w-4 h-4 text-gray-500 transform transition ${
                    showCities ? "rotate-180" : ""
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
                placeholder="Search for flight, hotel, or tour"
                className="w-full px-4 py-2 text-gray-700 outline-none border border-gray-200 rounded-md sm:border-none sm:rounded-none"
              />
            </div>

            {/* Search Button */}
            <button
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md sm:rounded-full font-semibold flex items-center justify-center transition w-full sm:w-auto"
              onClick={navigateToServiceList}
            >
              <FiSearch className="mr-2 h-5 w-5" /> Search
            </button>
          </div>
        </div>
      </section>

      {/* 🌎 Why Book With Us (Travel Features) */}
      <section className="relative z-20 -mt-16">
        <div className="relative bg-blue-100 rounded-tl-[80px] rounded-tr-[80px] py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  icon: <FaPlane className="text-4xl text-blue-600" />,
                  title: "Global Destinations",
                  text: "Access to the best flights, hotels, and experiences worldwide.",
                  bg: "bg-white",
                },
                {
                  icon: <FaCalendarCheck className="text-4xl text-green-600" />,
                  title: "Flexible Booking",
                  text: "Easily modify or cancel plans with transparent and customer-friendly policies.",
                  bg: "bg-white",
                },
                {
                  icon: <FaRoute className="text-4xl text-pink-600" />,
                  title: "Personalized Itineraries",
                  text: "Expert agents craft a journey tailored exactly to your unique interests.",
                  bg: "bg-white",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                  className={`${item.bg} rounded-xl shadow-lg p-8 text-center hover:scale-[1.02] transition duration-300 cursor-pointer`}
                >
                  <div className="mb-4 flex justify-center">{item.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-700">{item.text}</p>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Wave Divider for visual separation */}
        <div className="absolute -bottom-1 left-0 w-full overflow-hidden leading-[0]">
          <svg
            className="relative block w-full h-16"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            viewBox="0 0 1200 120"
          >
            {/* The fill color matches the bg-blue-100 in the section above */}
            <path
              d="M0,0 C300,120 900,120 1200,0 L1200,120 L0,120 Z"
              fill="#bfdbfe"
            ></path>
          </svg>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4">
        
        <hr className="my-8 border-gray-200" />
        
        {/* 🏝️ Featured Destinations (Slider) */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Featured Destinations</h2>
          <Slider {...categorySlider}>
            {destinationImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition duration-300 cursor-pointer group"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <img
                    src={img}
                    alt={`destination ${id + 1}`}
                    className="w-full h-48 object-cover group-hover:scale-[1.03] transition duration-500"
                  />
                  <div className="p-4">
                    <p className="font-semibold text-gray-800">Explore World Wonder {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      Starts from ${1200 + id * 500}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </section>

        <hr className="my-8 border-gray-200" />

        {/* 💼 Travel Packages (Slider) */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Best Travel Packages</h2>
          <Slider {...categorySlider}>
            {packageImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition duration-300 cursor-pointer group"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <img
                    src={img}
                    alt={`package ${id + 1}`}
                    className="w-full h-48 object-cover group-hover:scale-[1.03] transition duration-500"
                  />
                  <div className="p-4">
                    <p className="font-semibold text-gray-800">All-Inclusive Luxury Trip {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      7 Days / 6 Nights
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </section>

        <hr className="my-8 border-gray-200" />

        {/* 📢 Two Marketing Banners */}
        <section className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative h-[280px] rounded-xl overflow-hidden shadow-lg group">
              <img
                src="https://images.pexels.com/photos/1039923/pexels-photo-1039923.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="banner1"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center p-6">
                <div className="text-white max-w-sm">
                  <h2 className="text-2xl font-bold mb-3">
                    Cruise Line Specials
                  </h2>
                  <button
                    className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg font-medium transition cursor-pointer"
                    // 🎯 Redirection applied
                    onClick={navigateToServiceList}
                  >
                    See All Cruises
                  </button>
                </div>
              </div>
            </div>

            <div className="relative h-[280px] rounded-xl overflow-hidden shadow-lg group">
              <img
                src="https://images.pexels.com/photos/1769363/pexels-photo-1769363.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="banner2"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-end p-6">
                <div className="text-right text-white max-w-sm">
                  <h2 className="text-2xl font-bold mb-3">
                    Book Your Honeymoon
                  </h2>
                  <button
                    className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg font-medium transition cursor-pointer"
                    // 🎯 Redirection applied
                    onClick={navigateToServiceList}
                  >
                    Get a Quote
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <hr className="my-8 border-gray-200" />

        {/* 🎒 Travel Essentials (Slider) */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Travel Essentials & Gear</h2>
          <Slider {...categorySlider}>
            {travelEssentialsImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition duration-300 cursor-pointer group"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <img
                    src={img}
                    alt={`essential ${id + 1}`}
                    className="w-full h-48 object-cover group-hover:scale-[1.03] transition duration-500"
                  />
                  <div className="p-4">
                    <p className="font-semibold text-gray-800">Must-Have Gear {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      From ${20 + id * 10}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </section>

        <hr className="my-8 border-gray-200" />

        {/* 📢 Fullwidth Marketing Banner */}
        <section className="py-12">
          <div className="relative h-[300px] rounded-xl overflow-hidden shadow-2xl group">
            <img
              src="https://images.pexels.com/photos/3358052/pexels-photo-3358052.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="big-banner"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-start p-10">
              <div className="text-left text-white max-w-md">
                <h2 className="text-3xl font-bold mb-4">
                  Ready for an Unforgettable Journey?
                </h2>
                <p className="mb-4">
                  Our experienced travel advisors are here to help you plan the trip of a lifetime, stress-free.
                </p>
                <button
                  className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-medium transition cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  Talk to an Advisor
                </button>
              </div>
            </div>
          </div>
        </section>

        <hr className="my-8 border-gray-200" />

        {/* ⭐ Reviews Section */}
        <section className="py-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">Traveler Testimonials</h2>
          <Slider {...reviewSlider}>
            {[
              "The custom itinerary was perfect! Everything was smooth, from the flights to the hotel bookings. We'll be back!",
              "I highly recommend their all-inclusive packages. No stress, amazing service, and unforgettable destinations.",
              "Booking was easy, and the customer support was excellent when we had a last-minute change. True professionals.",
            ].map((review, id) => (
              <div key={id} className="p-4">
                <div
                  className="bg-white border border-purple-200 p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <FaQuoteLeft className="text-blue-600 text-3xl mb-3" />
                  <p className="text-gray-700 mb-4 italic">"{review}"</p>
                  <div className="flex items-center gap-2">
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <FaStar key={i} className="text-yellow-500" />
                      ))}
                  </div>
                  <p className="mt-2 font-semibold text-gray-800">Happy Traveler {id + 1}</p>
                </div>
              </div>
            ))}
          </Slider>
        </section>
      </div>
      
      {/* Footer/Spacing for a complete page view */}
      <div className="h-20 bg-gray-200 mt-10"></div>
    </div>
  );
}