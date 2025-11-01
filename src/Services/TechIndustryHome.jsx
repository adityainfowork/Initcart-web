import React from "react";
import Slider from "react-slick";
// 🚨 IMPORTANT: Use useNavigate to enable actual routing 🚨
import { useNavigate } from "react-router-dom";

import { FiSearch } from "react-icons/fi";
import {
  FaQuoteLeft,
  FaStar,
  FaCubes, // Scalable Solutions
  FaHeadset, // 24/7 Support
  FaLightbulb, // Innovation/Consulting
} from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Function name: TechIndustryHome
export default function TechIndustryHome() {
  // Initialize the navigation hook
  const navigate = useNavigate();

  // 🎯 Single Redirection Function (Assuming it navigates to a generic service list page)
  const navigateToServiceList = () => {
    navigate("/servicelist"); // Changed from the fitness example's specific path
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

  // 💻 UPDATED Image content for Tech Industry Platform (More Specific Images)
  const productOfferingsImages = [
    // 1. SaaS Dashboard (Product Based)
    "https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 2. Data Security Software (Product Based)
    "https://images.pexels.com/photos/5389947/pexels-photo-5389947.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 3. AI/Machine Learning Model
    "https://images.pexels.com/photos/7443187/pexels-photo-7443187.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 4. Cloud API Management
    "https://images.pexels.com/photos/57690/pexels-photo-57690.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 5. CRM/ERP System
    "https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 6. Mobile Application Interface
    "https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  const serviceSolutionsImages = [
    // 1. Development Team Working (Service Based)
    "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 2. IT Consulting/Strategy Meeting
    "https://images.pexels.com/photos/3184457/pexels-photo-3184457.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 3. Server Maintenance/Managed Services
    "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 4. Project Management/Timeline
    "https://images.pexels.com/photos/3622437/pexels-photo-3622437.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 5. System Architecture Planning (Diagrams)
    "https://images.pexels.com/photos/5905537/pexels-photo-5905537.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 6. Remote Support Technician
    "https://images.pexels.com/photos/4386476/pexels-photo-4386476.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  const marketingAgencyImages = [
    // 1. SEO/Content Strategy (Marketing Agency)
    "https://images.pexels.com/photos/5905581/pexels-photo-5905581.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 2. Digital Campaign Analysis (Graphs)
    "https://images.pexels.com/photos/4166760/pexels-photo-4166760.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 3. Social Media Management Interface
    "https://images.pexels.com/photos/7841312/pexels-photo-7841312.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 4. Creative Branding/Design Process
    "https://images.pexels.com/photos/7535073/pexels-photo-7535073.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 5. Team Brainstorming Marketing Ideas
    "https://images.pexels.com/photos/6686307/pexels-photo-6686307.jpeg?auto=compress&cs=tinysrgb&w=400",
    // 6. UI/UX Design Mockup
    "https://images.pexels.com/photos/3854407/pexels-photo-3854407.jpeg?auto=compress&cs=tinysrgb&w=400",
  ];

  // Category text is set to Tech Industry segments
  const searchCategories = [
    { label: "Product Based" },
    { label: "Service Based" },
    { label: "Marketing Agency" },
  ];

  const [selectedCity, setSelectedCity] = React.useState("Ahmedabad");
  const [showCities, setShowCities] = React.useState(false);

  return (
    <div className="bg-gray-50">
      {/* 🎯 Hero Banner */}
      <section className="relative w-full h-[540px]">
        <img
          // ⭐ UPDATED MAIN BANNER IMAGE (Modern data center/tech office)
          src="https://images.pexels.com/photos/3894153/pexels-photo-3894153.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="tech-banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900/70"></div>

        {/* Search Box with Categories above it */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          {/* Title */}
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
            Find the Best Tech Companies and IT Services Near You
          </h2>
          <p className="text-blue-100 text-xs sm:text-sm md:text-base mb-6 max-w-[90%] sm:max-w-[80%]">
            <span className="font-semibold">300+</span> verified tech companies and{" "}
            <span className="font-semibold">150+</span> IT services to help your business grow and innovate!
          </p>

          {/* Tabs */}
          {/* Tabs */}
          <div className="bg-[#00000080] text-white rounded-2xl flex items-center justify-start sm:justify-center gap-4 sm:gap-6 px-4 py-3 w-[95%] sm:w-[85%] md:w-[70%] lg:w-[60%] overflow-x-auto scrollbar-hide">
            {["Industry", "FinTech", "HealthTech", "E-commerce"].map((tab, idx) => (
              <button
                key={idx}
                className={`flex-shrink-0 pb-1 text-xs sm:text-sm md:text-base font-semibold border-b-2 ${idx === 0
                    ? "border-white text-white"
                    : "border-transparent text-gray-300 hover:text-white hover:border-white"
                  } transition`}
                onClick={navigateToServiceList} // keep your navigation function
              >
                {tab}
              </button>
            ))}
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
                placeholder="Search for company, service, or IT solution"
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

      {/* 🚀 Our Core Capabilities (Tech Features) */}
      <section className="relative z-20 -mt-16">
        <div className="relative bg-blue-100 rounded-tl-[80px] rounded-tr-[80px] py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  icon: <FaCubes className="text-4xl text-blue-600" />,
                  title: "Scalable Solutions",
                  text: "Build and deploy applications that grow seamlessly with your business needs.",
                  bg: "bg-white",
                },
                {
                  icon: <FaHeadset className="text-4xl text-green-600" />,
                  title: "24/7 Expert Support",
                  text: "Dedicated technical teams available around the clock for mission-critical operations.",
                  bg: "bg-white",
                },
                {
                  icon: <FaLightbulb className="text-4xl text-pink-600" />,
                  title: "Innovation & Consulting",
                  text: "Strategic guidance from CTO-level experts to future-proof your tech stack.",
                  bg: "bg-white",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  // 🎯 Redirection applied & cursor added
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
        {/* 📦 Product Based Solutions */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold mb-4">Featured Product Solutions (SaaS, API, Software)</h2>
          <Slider {...categorySlider}>
            {productOfferingsImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  // 🎯 Redirection applied & cursor added
                  onClick={navigateToServiceList}
                  className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                >
                  <img
                    src={img}
                    alt={`product ${id + 1}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold">Enterprise Cloud Platform {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      Tier {1 + id} Subscription
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </section>

        {/* 🛠️ Service Based Solutions */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold mb-4">Expert Service Solutions (Dev, Consulting, IT)</h2>
          <Slider {...categorySlider}>
            {serviceSolutionsImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  // 🎯 Redirection applied & cursor added
                  onClick={navigateToServiceList}
                  className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                >
                  <img
                    src={img}
                    alt={`service ${id + 1}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold">Custom Software Consulting {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      Project Duration: 4-6 Months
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
                src="https://images.pexels.com/photos/10368582/pexels-photo-10368582.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="banner1"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center p-6">
                <div className="text-white max-w-sm">
                  <h2 className="text-2xl font-bold mb-3">
                    Unlock the Power of AI
                  </h2>
                  <button
                    className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer"
                    // 🎯 Redirection applied
                    onClick={navigateToServiceList}
                  >
                    Request a Demo
                  </button>
                </div>
              </div>
            </div>

            <div className="relative h-[280px] rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://images.pexels.com/photos/6238128/pexels-photo-6238128.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="banner2"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-end p-6">
                <div className="text-right text-white max-w-sm">
                  <h2 className="text-2xl font-bold mb-3">
                    Cybersecurity Audit
                  </h2>
                  <button
                    className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer"
                    // 🎯 Redirection applied
                    onClick={navigateToServiceList}
                  >
                    Schedule Your Assessment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 📣 Digital Marketing Agency */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold mb-4">Digital Marketing Agency (Growth & Strategy)</h2>
          <Slider {...categorySlider}>
            {marketingAgencyImages.map((img, id) => (
              <div key={id} className="p-2">
                <div
                  // 🎯 Redirection applied & cursor added
                  onClick={navigateToServiceList}
                  className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                >
                  <img
                    src={img}
                    alt={`marketing ${id + 1}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="font-semibold">Full-Stack Digital Strategy {id + 1}</p>
                    <p className="text-sm text-gray-500">
                      Monthly Retainer Package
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
              src="https://images.pexels.com/photos/4050302/pexels-photo-4050302.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="big-banner"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-end p-10">
              <div className="text-right text-white max-w-md">
                <h2 className="text-3xl font-bold mb-4">
                  Future-Proof Your Business
                </h2>
                <p className="mb-4">
                  Partner with the technology leaders to build resilient, innovative, and market-ready digital products.
                </p>
                <button
                  className="bg-blue-600 px-6 py-2 rounded-lg cursor-pointer"
                  // 🎯 Redirection applied
                  onClick={navigateToServiceList}
                >
                  Contact Sales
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
              "Their cloud infrastructure platform transformed our operational efficiency. Scalability is no longer a concern.",
              "The custom development team delivered our application ahead of schedule and under budget. Truly excellent service!",
              "We saw a 40% increase in lead generation after implementing their digital marketing strategy. Highly recommend their expertise.",
            ].map((review, id) => (
              <div key={id} className="p-4">
                <div
                  // 🎯 Redirection applied & cursor added
                  onClick={navigateToServiceList}
                  className="bg-purple-100 p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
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
                  <p className="mt-2 font-semibold">Tech Partner {id + 1}</p>
                </div>
              </div>
            ))}
          </Slider>
        </section>
      </div>
    </div>
  );
}