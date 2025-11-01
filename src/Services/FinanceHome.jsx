import React from "react";
import Slider from "react-slick";
// 🚨 REQUIRED: Import useNavigate for actual routing
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import {
  FaQuoteLeft,
  FaStar,
  FaChartLine, // New icon for Investment Growth
  FaShieldAlt, // New icon for Security/Risk Management
  FaHandshake, // New icon for Expert Consultation
} from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Function name: FinanceHome
export default function FinanceHome() {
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

  // 💰 UPDATED Image content for Finance Platform
  const investmentImages = [
    // 1. Stock Market/Trading
    "https://images.pexels.com/photos/7176332/pexels-photo-7176332.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 2. Real Estate Investment
    "https://images.pexels.com/photos/10368582/pexels-photo-10368582.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 3. Mutual Funds/Portfolio
    "https://images.pexels.com/photos/4166737/pexels-photo-4166737.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 4. Retirement Planning/Savings
    "https://images.pexels.com/photos/3943729/pexels-photo-3943729.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 5. Educational Trading/Graphs
    "https://images.pexels.com/photos/730554/pexels-photo-730554.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 6. Gold/Commodities
    "https://images.pexels.com/photos/4137332/pexels-photo-4137332.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  const loanProductImages = [
    // 1. Home Loans
    "https://images.pexels.com/photos/163886/pexels-photo-163886.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 2. Personal Loans
    "https://images.pexels.com/photos/4386476/pexels-photo-4386476.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 3. Business Funding
    "https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 4. Debt Consolidation
    "https://images.pexels.com/photos/3377405/pexels-photo-3377405.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 5. Credit Cards
    "https://images.pexels.com/photos/4386375/pexels-photo-4386375.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 6. Auto Loans
    "https://images.pexels.com/photos/3807664/pexels-photo-3807664.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  const knowledgeCenterImages = [
    // 1. Financial News
    "https://images.pexels.com/photos/5905700/pexels-photo-5905700.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 2. Budgeting Software
    "https://images.pexels.com/photos/6863266/pexels-photo-6863266.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 3. Tax Filing
    "https://images.pexels.com/photos/4319803/pexels-photo-4319803.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 4. E-books/Guides
    "https://images.pexels.com/photos/6329437/pexels-photo-6329437.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 5. Financial Seminars
    "https://images.pexels.com/photos/4500355/pexels-photo-4500355.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 6. Wealth Management
    "https://images.pexels.com/photos/7567702/pexels-photo-7567702.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  // Category text is set to Finance areas
  const searchCategories = [
    { label: "Invest" },
    { label: "Save" },
    { label: "Borrow" },
    { label: "Retire" },
    { label: "Insure" },
  ];

  return (
    <div className="bg-gray-50">
      {/* 🎯 Hero Banner */}
      <section className="relative w-full h-[540px]">
        <img
          src="https://images.pexels.com/photos/6863286/pexels-photo-6863286.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="finance-banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900/60"></div>

        {/* Search Box with Categories above it */}
   <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
  {/* Title */}
  <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
    Find the Best Financial Advisors and Services Near You
  </h2>
  <p className="text-blue-100 text-xs sm:text-sm md:text-base mb-6 max-w-[90%] sm:max-w-[80%]">
    <span className="font-semibold">200+</span> verified advisors and{" "}
    <span className="font-semibold">100+</span> financial services to grow your wealth and secure your future!
  </p>

  {/* Tabs */}
  <div className="bg-[#00000080] text-white rounded-2xl flex items-center justify-start sm:justify-center gap-4 sm:gap-6 px-4 py-3 w-[95%] sm:w-[85%] md:w-[70%] lg:w-[60%] overflow-x-auto scrollbar-hide">
    {["ADVISORS", "BANKS", "INSURANCE", "INVESTMENTS", "ONLINE SERVICES"].map(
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
        placeholder="Search for advisor, bank, or financial service"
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

      {/* 📈 Our Value Proposition (Finance Features) */}
      <section className="relative z-20 -mt-16">
        <div className="relative bg-blue-100 rounded-tl-[80px] rounded-tr-[80px] py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  icon: <FaChartLine className="text-4xl text-blue-600" />,
                  title: "Optimized Growth",
                  text: "Powerful tools and data to help you maximize returns on your investments.",
                  bg: "bg-white",
                },
                {
                  icon: <FaShieldAlt className="text-4xl text-green-600" />,
                  title: "Secure & Compliant",
                  text: "Industry-leading security and regulatory compliance for your peace of mind.",
                  bg: "bg-white",
                },
                {
                  icon: <FaHandshake className="text-4xl text-pink-600" />,
                  title: "Expert Consultation",
                  text: "Connect with certified financial advisors for personalized planning.",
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
        {/* 💵 Popular Investment Options (Slider) */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold mb-4">Popular Investment Options</h2>
          <Slider {...categorySlider}>
            {investmentImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <img
                    src={img}
                    alt={`investment ${id + 1}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold">High-Growth Fund {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      Avg Return: 12.{3 + id}%
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </section>

        {/* 🏦 Featured Loan Products (Slider) */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold mb-4">Featured Loan Products</h2>
          <Slider {...categorySlider}>
            {loanProductImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <img
                    src={img}
                    alt={`loan product ${id + 1}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold">Low-Interest Mortgage {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      Rate starting from 3.{1 + id}%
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
                src="https://images.pexels.com/photos/3943725/pexels-photo-3943725.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="banner1"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center p-6">
                <div className="text-white max-w-sm">
                  <h2 className="text-2xl font-bold mb-3">
                    Retirement Planning
                  </h2>
                  <button
                    className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer"
                    // 🎯 Redirection applied
                    onClick={navigateToServiceList}
                  >
                    Start Your Pension
                  </button>
                </div>
              </div>
            </div>

            <div className="relative h-[280px] rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://images.pexels.com/photos/5905581/pexels-photo-5905581.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="banner2"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-end p-6">
                <div className="text-right text-white max-w-sm">
                  <h2 className="text-2xl font-bold mb-3">
                    Trade Stocks & ETFs
                  </h2>
                  <button
                    className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer"
                    // 🎯 Redirection applied
                    onClick={navigateToServiceList}
                  >
                    Open a Trading Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 📚 Financial Knowledge Center (Slider) */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold mb-4">Financial Knowledge Center</h2>
          <Slider {...categorySlider}>
            {knowledgeCenterImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  <img
                    src={img}
                    alt={`knowledge resource ${id + 1}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold">Guide to Investing {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      Free E-book Download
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
              src="https://images.pexels.com/photos/5849586/pexels-photo-5849586.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="big-banner"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-start p-10">
              <div className="text-left text-white max-w-md">
                <h2 className="text-3xl font-bold mb-4">
                  Simplify Your Wealth Management
                </h2>
                <p className="mb-4">
                  Take control of your future with our unified platform for investing, saving, and borrowing.
                </p>
                <button
                  className="bg-blue-600 px-6 py-2 rounded-lg cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  Get Started Today
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ⭐ Reviews Section */}
        <section className="py-12">
          <h2 className="text-2xl font-semibold mb-6">Client Success Stories</h2>
          <Slider {...reviewSlider}>
            {[
              "The investment tools are intuitive and powerful. I've seen better returns since switching to this platform!",
              "Their financial advisor helped me structure my retirement plan perfectly. Highly professional and trustworthy.",
              "I used their mortgage rate comparison and saved thousands! The service is transparent and incredibly helpful.",
            ].map((review, id) => (
              <div key={id} className="p-4">
                <div
                  className="bg-purple-100 p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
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
                  <p className="mt-2 font-semibold">Satisfied Client {id + 1}</p>
                </div>
              </div>
            ))}
          </Slider>
        </section>
      </div>
    </div>
  );
}