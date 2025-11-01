import React from "react";
import Slider from "react-slick";
// 🚨 IMPORTANT: Use useNavigate to enable actual routing 🚨
import { useNavigate } from "react-router-dom";

import { FiSearch } from "react-icons/fi";
import {
  FaUserCheck,
  FaCalendarAlt,
  FaCogs,
  FaQuoteLeft,
  FaStar,
} from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function FitnessGymHome() {
  // Initialize the navigation hook
  const navigate = useNavigate();

  // 🎯 Single Redirection Function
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

  const [selectedCity, setSelectedCity] = React.useState("Ahmedabad");
  const [showCities, setShowCities] = React.useState(false);


  // Image data remains the same
  const workoutImages = [
    "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.pexels.com/photos/2204196/pexels-photo-2204196.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.pexels.com/photos/1092873/pexels-photo-1092873.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.pexels.com/photos/4325466/pexels-photo-4325466.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  const classImages = [
    "https://images.pexels.com/photos/949126/pexels-photo-949126.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.pexels.com/photos/3863071/pexels-photo-3863071.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.pexels.com/photos/3768228/pexels-photo-3768228.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.pexels.com/photos/4761356/pexels-photo-4761356.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.pexels.com/photos/2247179/pexels-photo-2247179.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.pexels.com/photos/4145347/pexels-photo-4145347.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  const equipmentImages = [
    "https://images.pexels.com/photos/17345517/pexels-photo-17345517/free-photo-of-man-doing-pull-ups.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.pexels.com/photos/4761376/pexels-photo-4761376.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.pexels.com/photos/2780775/pexels-photo-2780775.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.pexels.com/photos/1547248/pexels-photo-1547248.jpeg?auto=compress&cs=tinysrgb&w=400",
    "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  const searchCategories = [
    { label: "Men's" },
    { label: "Ladies" },
    { label: "Classes" },
    { label: "Programs" },
    { label: "PT" },
  ];

  return (
    <div className="bg-gray-50">
      {/* 🎯 Hero Banner */}
      <section className="relative w-full h-[540px]">
        <img
          src="https://images.pexels.com/photos/3253501/pexels-photo-3253501.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="gym-banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          {/* Title */}
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
            Find the Best Gyms and Trainers Near You
          </h2>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base mb-6 max-w-[90%] sm:max-w-[80%]">
            <span className="font-semibold">500+</span> verified trainers and{" "}
            <span className="font-semibold">300+</span> fitness centers to help you stay healthy and strong!
          </p>

          {/* Tabs */}
          <div className="bg-[#00000080] text-white rounded-2xl flex items-center justify-start sm:justify-center gap-4 sm:gap-6 px-4 py-3 w-[95%] sm:w-[85%] md:w-[70%] lg:w-[60%] overflow-x-auto scrollbar-hide">
            {["GYMS", "TRAINERS", "YOGA CENTERS", "CROSSFIT", "ONLINE WORKOUTS"].map(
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
                placeholder="Search for gym, trainer, or fitness center"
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

      <div className="max-w-6xl mx-auto px-4">
        {/* 🏋️ Feature Grid (Our Services) */}
        <section className="relative z-20 -mt-16">
          <div className="relative bg-blue-50 rounded-tl-[80px] rounded-tr-[80px] py-16">
            <div className="max-w-6xl mx-auto px-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  {
                    icon: <FaUserCheck className="text-4xl text-blue-600" />,
                    title: "Certified Trainers",
                    text: "Work with highly qualified and experienced professionals.",
                    bg: "bg-white",
                  },
                  {
                    icon: <FaCalendarAlt className="text-4xl text-green-600" />,
                    title: "Flexible Time Slots",
                    text: "Morning, afternoon, or night—we fit your schedule.",
                    bg: "bg-white",
                  },
                  {
                    icon: <FaCogs className="text-4xl text-pink-600" />,
                    title: "Top-Tier Equipment",
                    text: "Access the latest and best fitness machines.",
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
          {/* ... shape divider ... */}
        </section>

        {/* 💪 Popular Workout Programs (Slider) */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold mb-4">Popular Workout Programs</h2>
          <Slider {...categorySlider}>
            {workoutImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <img
                    src={img}
                    alt={`program ${id + 1}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold">HIIT Blast Program {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      ₹{(id + 1) * 2}k / Month
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </section>

        {/* 🧘 Group Fitness Classes (Slider) */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold mb-4">Group Fitness Classes</h2>
          <Slider {...categorySlider}>
            {classImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <img
                    src={img}
                    alt={`class ${id + 1}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold">Yoga & Spin Combo {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      ₹{(id + 1) * 1}k / Week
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
                src="https://images.pexels.com/photos/317157/pexels-photo-317157.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="banner1"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center p-6">
                <div className="text-white max-w-sm">
                  <h2 className="text-2xl font-bold mb-3">
                    Start Your Fitness Journey
                  </h2>
                  <button
                    className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer"
                    // 🎯 Redirection applied
                    onClick={navigateToServiceList}
                  >
                    Join Now
                  </button>
                </div>
              </div>
            </div>

            <div className="relative h-[280px] rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://images.pexels.com/photos/6684666/pexels-photo-6684666.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="banner2"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-end p-6">
                <div className="text-right text-white max-w-sm">
                  <h2 className="text-2xl font-bold mb-3">
                    Expert Personal Training
                  </h2>
                  <button
                    className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer"
                    // 🎯 Redirection applied
                    onClick={navigateToServiceList}
                  >
                    Book a Trial
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ⚙️ High-End Equipment (Slider) */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold mb-4">High-End Equipment</h2>
          <Slider {...categorySlider}>
            {equipmentImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <img
                    src={img}
                    alt={`equipment ${id + 1}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold">Treadmill Model {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      Annual Plan: ₹{(id + 1) * 10}k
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
              src="https://images.pexels.com/photos/4761376/pexels-photo-4761376.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="big-banner"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-end p-10">
              <div className="text-right text-white max-w-md">
                <h2 className="text-3xl font-bold mb-4">
                  Unleash Your Full Potential
                </h2>
                <p className="mb-4">
                  Achieve your goals with state-of-the-art facilities and a supportive community.
                </p>
                <button
                  className="bg-blue-600 px-6 py-2 rounded-lg cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ⭐ Reviews Section */}
        <section className="py-12">
          <h2 className="text-2xl font-semibold mb-6">What Our Members Say</h2>
          <Slider {...reviewSlider}>
            {[
              "Amazing experience! I found a supportive community and hit my fitness goals in just a month.",
              "The trainers are certified and incredibly helpful. The facility is clean and well-maintained.",
              "Flexible class schedules make it easy to fit my workouts in, even with a busy job.",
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
                  <p className="mt-2 font-semibold">Member {id + 1}</p>
                </div>
              </div>
            ))}
          </Slider>
        </section>
      </div>
    </div>
  );
}