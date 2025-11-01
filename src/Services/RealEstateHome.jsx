import React from "react";
import Slider from "react-slick";
import { FiSearch } from "react-icons/fi";
import {
    FaShieldAlt,
    FaHandshake,
    FaMapMarkedAlt,
    FaQuoteLeft,
    FaStar,
} from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Define the function to handle redirection
const redirectToRealEstate = () => {
    window.location.href = "/realestate";
};

export default function RealEstateHome() {
    // This slider configuration is already responsive.
    // The key mobile setting is: { breakpoint: 480, settings: { slidesToShow: 1 } }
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
            { breakpoint: 480, settings: { slidesToShow: 1 } }, // Mobile setting for one item
        ],
    };

    // This slider is already responsive with one slide on mobile/tablet (1024px)
    const reviewSlider = {
        dots: true,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 4000,
        speed: 500,
        slidesToShow: 2,
        slidesToScroll: 1,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 1 } }, // Single slide for mobile/tablet
        ],
    };

    const propertyImages = [
        "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/4393910/pexels-photo-4393910.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400",
    ];

    const rentalImages = [
        "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/37347/house-home-family-room-37347.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/4393912/pexels-photo-4393912.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/323776/pexels-photo-323776.jpeg?auto=compress&cs=tinysrgb&w=400",
    ];

    const commercialImages = [
        "https://images.pexels.com/photos/37347/office-building-architecture-37347.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/4393911/pexels-photo-4393911.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/373965/pexels-photo-373965.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/374074/pexels-photo-374074.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=400",
    ];

    const searchCategories = [
        { label: "Buy" },
        { label: "Rent" },
        { label: "Commercial" },
        { label: "Plot" },
        { label: "PG" },
    ];

    const [selectedCity, setSelectedCity] = React.useState("Ahmedabad");
    const [showCities, setShowCities] = React.useState(false);

    return (
        <div className="bg-gray-50">
            {/* Hero Banner */}
            <section className="relative w-full h-[540px]">
                <img
                    src="https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="banner"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40"></div>

                {/* Search Box with Categories above it */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
                    {/* Title */}
                    <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
                        Find the Best Properties and Real Estate Services Near You
                    </h2>
                    <p className="text-blue-100 text-xs sm:text-sm md:text-base mb-6 max-w-[90%] sm:max-w-[80%]">
                        <span className="font-semibold">500+</span> verified properties and{" "}
                        <span className="font-semibold">300+</span> real estate services to help you buy, sell, or rent your dream home!
                    </p>

                    {/* Tabs */}
                    <div className="bg-[#00000080] text-white rounded-2xl flex items-center justify-start sm:justify-center gap-4 sm:gap-6 px-4 py-3 w-[95%] sm:w-[85%] md:w-[70%] lg:w-[60%] overflow-x-auto scrollbar-hide">
                        {["HOUSES", "APARTMENTS", "VILLAS", "LAND", "ONLINE LISTINGS"].map(
                            (tab, idx) => (
                                <button
                                    key={idx}
                                    className={`flex-shrink-0 pb-1 text-xs sm:text-sm md:text-base font-semibold border-b-2 ${idx === 0
                                            ? "border-white text-white"
                                            : "border-transparent text-gray-300 hover:text-white hover:border-white"
                                        } transition`}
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
                                placeholder="Search for property, house, or apartment"
                                className="w-full px-4 py-2 text-gray-700 outline-none border border-gray-200 rounded-md sm:border-none sm:rounded-none"
                            />
                        </div>

                        {/* Search Button */}
                        <button
                            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md sm:rounded-full font-semibold flex items-center justify-center transition w-full sm:w-auto"
                        >
                            <FiSearch className="h-5 w-5 mr-2 sm:hidden" /> Search
                        </button>
                    </div>
                </div>

            </section>

            {/* Feature Grid */}
            <section className="relative z-20 -mt-16">
                <div className="relative bg-blue-50 rounded-tl-[80px] rounded-tr-[80px] py-16">
                    <div className="max-w-6xl mx-auto px-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            {[
                                {
                                    icon: <FaShieldAlt className="text-4xl text-blue-600" />,
                                    title: "Verified Listings",
                                    text: "Every property is verified for authenticity.",
                                    bg: "bg-white",
                                },
                                {
                                    icon: <FaHandshake className="text-4xl text-green-600" />,
                                    title: "Easy Financing",
                                    text: "Get loan assistance with trusted banks.",
                                    bg: "bg-white",
                                },
                                {
                                    icon: <FaMapMarkedAlt className="text-4xl text-pink-600" />,
                                    title: "Prime Locations",
                                    text: "Homes in prime locations across cities.",
                                    bg: "bg-white",
                                },
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className={`${item.bg} rounded-xl shadow-lg p-8 text-center hover:scale-105 transition cursor-pointer`} // Added cursor-pointer
                                    onClick={redirectToRealEstate} // 🚩 Redirect Added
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
                {/* Featured Properties */}
                <section className="py-10">
                    <h2 className="text-2xl font-semibold mb-4">Featured Properties</h2>
                    <Slider {...categorySlider}>
                        {propertyImages.map((img, id) => (
                            <div key={id} className="p-2 **overflow-hidden**">
                                <div
                                    className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                                    onClick={redirectToRealEstate} // 🚩 Redirect Added
                                >
                                    <img
                                        src={img}
                                        alt={`property ${id + 1}`}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-4">
                                        <p className="font-semibold">Luxury Apartment {id + 1}</p>
                                        <p className="text-sm text-gray-500">₹{(id + 1) * 25} Lakhs</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </section>

                {/* Popular Rentals */}
                <section className="py-10">
                    <h2 className="text-2xl font-semibold mb-4">Popular Rentals</h2>
                    <Slider {...categorySlider}>
                        {rentalImages.map((img, id) => (
                            <div key={id} className="p-2 **overflow-hidden**">
                                <div
                                    className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                                    onClick={redirectToRealEstate} // 🚩 Redirect Added
                                >
                                    <img
                                        src={img}
                                        alt={`rental ${id + 1}`}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-4">
                                        <p className="font-semibold">Rental Flat {id + 1}</p>
                                        <p className="text-sm text-gray-500">₹{(id + 1) * 10}k / month</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </section>

                {/* Two Marketing Banners */}
                <section className="py-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="relative h-[280px] rounded-xl overflow-hidden shadow-lg">
                            <img
                                src="https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1600"
                                alt="banner1"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center p-6">
                                <div className="text-white max-w-sm">
                                    <h2 className="text-2xl font-bold mb-3">Find Your Dream Home</h2>
                                    <button
                                        className="bg-blue-600 px-5 py-2 rounded-lg"
                                        onClick={redirectToRealEstate} // 🚩 Redirect Added
                                    >
                                        Explore
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="relative h-[280px] rounded-xl overflow-hidden shadow-lg">
                            <img
                                src="https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1600"
                                alt="banner2"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-end p-6">
                                <div className="text-right text-white max-w-sm">
                                    <h2 className="text-2xl font-bold mb-3">Luxury Villas</h2>
                                    <button
                                        className="bg-blue-600 px-5 py-2 rounded-lg"
                                        onClick={redirectToRealEstate} // 🚩 Redirect Added
                                    >
                                        Discover
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Commercial Spaces */}
                <section className="py-10">
                    <h2 className="text-2xl font-semibold mb-4">Commercial Spaces</h2>
                    <Slider {...categorySlider}>
                        {commercialImages.map((img, id) => (
                            <div key={id} className="p-2 **overflow-hidden**">
                                <div
                                    className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                                    onClick={redirectToRealEstate} // 🚩 Redirect Added
                                >
                                    <img
                                        src={img}
                                        alt={`commercial ${id + 1}`}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-4">
                                        <p className="font-semibold">Office Space {id + 1}</p>
                                        <p className="text-sm text-gray-500">From ₹{(id + 1) * 15} Lakhs</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </section>

                {/* Fullwidth Marketing Banner */}
                <section className="py-12">
                    <div className="relative h-[300px] rounded-xl overflow-hidden shadow-lg">
                        <img
                            src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1600"
                            alt="big-banner"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-end p-10">
                            <div className="text-right text-white max-w-md">
                                <h2 className="text-3xl font-bold mb-4">Your Future Office Awaits</h2>
                                <p className="mb-4">Book premium commercial properties at prime locations.</p>
                                <button
                                    className="bg-blue-600 px-6 py-2 rounded-lg"
                                    onClick={redirectToRealEstate} // 🚩 Redirect Added
                                >
                                    Get Started
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Reviews Section */}
                <section className="py-12">
                    <h2 className="text-2xl font-semibold mb-6">What Our Clients Say</h2>
                    {/* The outer div for the reviews section needs an overflow-hidden for mobile to ensure proper bounds, though react-slick often manages this internally. */}
                    <div className="**overflow-hidden**">
                        <Slider {...reviewSlider}>
                            {[1, 2, 3].map((id) => (
                                <div key={id} className="p-4">
                                    <div className="bg-purple-100 p-6 rounded-lg shadow hover:shadow-lg transition">
                                        <FaQuoteLeft className="text-blue-600 text-3xl mb-3" />
                                        <p className="text-gray-700 mb-4">
                                            "Amazing experience! I found my dream house in just a week."
                                        </p>
                                        <div className="flex items-center gap-2">
                                            {Array(5)
                                                .fill(0)
                                                .map((_, i) => (
                                                    <FaStar key={i} className="text-yellow-500" />
                                                ))}
                                        </div>
                                        <p className="mt-2 font-semibold">Client {id}</p>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    </div>
                </section>
            </div>
        </div>
    );
}