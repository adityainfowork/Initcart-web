import React from "react";
import Slider from "react-slick";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import {
    FaQuoteLeft,
    FaStar,
    FaFileInvoiceDollar,
    FaBalanceScale,
    FaUserMd,
    FaHardHat,
} from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Function name: ProfessionalHome
export default function ProfessionalHome() {
    const navigate = useNavigate();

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

    const caServicesImages = [
        "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/5668480/pexels-photo-5668480.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/3760069/pexels-photo-3760069.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/6863110/pexels-photo-6863110.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/3760071/pexels-photo-3760071.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/4307771/pexels-photo-4307771.jpeg?auto=compress&cs=tinysrgb&w=400",
    ];

    const advocateServicesImages = [
        "https://images.pexels.com/photos/6873136/pexels-photo-6873136.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/4488358/pexels-photo-4488358.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/3762953/pexels-photo-3762953.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/6765798/pexels-photo-6765798.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/6643851/pexels-photo-6643851.jpeg?auto=compress&cs=tinysrgb&w=400",
    ];

    const miscProfessionalImages = [
        "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/4482914/pexels-photo-4482914.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/1105769/pexels-photo-1105769.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/7533083/pexels-photo-7533083.jpeg?auto=compress&cs=tinysrgb&w=400",
    ];

    const searchCategories = [
        { label: "CA (Chartered Accountant)" },
        { label: "Advocate (Lawyer)" },
        { label: "Doctor" },
        { label: "Architect" },
    ];

    const [selectedCity, setSelectedCity] = React.useState("Ahmedabad");
    const [showCities, setShowCities] = React.useState(false);

    return (
        <div className="bg-gray-50">
            <section className="relative w-full h-[540px]">
                <img
                    src="https://images.pexels.com/photos/4307872/pexels-photo-4307872.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="professional-banner"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-blue-900/60"></div>

                <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
                    {/* Title */}
                    <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
                        Find Trusted Professionals for Your Home
                    </h2>
                    <p className="text-blue-100 text-xs sm:text-sm md:text-base mb-6 max-w-[90%] sm:max-w-[80%]">
                        <span className="font-semibold">500+</span> verified professionals and{" "}
                        <span className="font-semibold">300+</span> home services to keep your house running smoothly!
                    </p>

                    {/* Tabs */}
                    <div className="bg-[#00000080] text-white rounded-2xl flex items-center justify-start sm:justify-center gap-4 sm:gap-6 px-4 py-3 w-[95%] sm:w-[85%] md:w-[70%] lg:w-[60%] overflow-x-auto scrollbar-hide">
                        {["ELECTRICIANS", "PLUMBERS", "CLEANERS", "PAINTERS", "ONLINE SERVICES"].map(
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
                                placeholder="Search for professional or home service"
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

            <section className="relative z-20 -mt-16">
                <div className="relative bg-blue-100 rounded-tl-[80px] rounded-tr-[80px] py-16">
                    <div className="max-w-6xl mx-auto px-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            {[
                                {
                                    icon: <FaFileInvoiceDollar className="text-4xl text-blue-600" />,
                                    title: "Financial Expertise (CA)",
                                    text: "Comprehensive tax planning, audit, and business advisory services.",
                                    bg: "bg-white",
                                },
                                {
                                    icon: <FaBalanceScale className="text-4xl text-green-600" />,
                                    title: "Legal Representation (Advocate)",
                                    text: "Skilled lawyers for litigation, corporate law, and personal legal matters.",
                                    bg: "bg-white",
                                },
                                {
                                    icon: <FaHardHat className="text-4xl text-pink-600" />,
                                    title: "Design & Build (Architect)",
                                    text: "Innovative design and project management for residential and commercial spaces.",
                                    bg: "bg-white",
                                },
                            ].map((item, i) => (
                                <div
                                    key={i}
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
                <section className="py-10">
                    <h2 className="text-2xl font-semibold mb-4">Top Rated CAs for Tax & Audit</h2>
                    <Slider {...categorySlider}>
                        {caServicesImages.map((img, id) => (
                            <div key={id} className="p-2">
                                <div
                                    className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                                    onClick={navigateToServiceList}
                                >
                                    <img
                                        src={img}
                                        alt={`CA service ${id + 1}`}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-4">
                                        <p className="font-semibold">CA Firm Name & Co. {id + 1}</p>
                                        <p className="text-sm text-gray-500">
                                            Corporate Tax Specialist
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </section>

                <section className="py-10">
                    <h2 className="text-2xl font-semibold mb-4">Find Expert Advocates & Attorneys</h2>
                    <Slider {...categorySlider}>
                        {advocateServicesImages.map((img, id) => (
                            <div key={id} className="p-2">
                                <div
                                    className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                                    onClick={navigateToServiceList}
                                >
                                    <img
                                        src={img}
                                        alt={`advocate service ${id + 1}`}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-4">
                                        <p className="font-semibold">Advocate John Doe Associates {id + 1}</p>
                                        <p className="text-sm text-gray-500">
                                            Property & Civil Law
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </section>

                <section className="py-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div
                            className="relative h-[280px] rounded-xl overflow-hidden shadow-lg cursor-pointer"
                            onClick={navigateToServiceList}
                        >
                            <img
                                src="https://images.pexels.com/photos/3972755/pexels-photo-3972755.jpeg?auto=compress&cs=tinysrgb&w=1600"
                                alt="banner1"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center p-6">
                                <div className="text-white max-w-sm">
                                    <h2 className="text-2xl font-bold mb-3">
                                        Schedule Your Free Tax Consultation
                                    </h2>
                                    <button
                                        className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer"
                                        onClick={e => { e.stopPropagation(); navigateToServiceList() }}
                                    >
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div
                            className="relative h-[280px] rounded-xl overflow-hidden shadow-lg cursor-pointer"
                            onClick={navigateToServiceList}
                        >
                            <img
                                src="https://images.pexels.com/photos/7083907/pexels-photo-7083907.jpeg?auto=compress&cs=tinysrgb&w=1600"
                                alt="banner2"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-end p-6">
                                <div className="text-right text-white max-w-sm">
                                    <h2 className="text-2xl font-bold mb-3">
                                        Need a Specialist Doctor?
                                    </h2>
                                    <button
                                        className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer"
                                        onClick={e => { e.stopPropagation(); navigateToServiceList() }}
                                    >
                                        Find Doctors
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-10">
                    <h2 className="text-2xl font-semibold mb-4">Top Medical and Architectural Experts</h2>
                    <Slider {...categorySlider}>
                        {miscProfessionalImages.map((img, id) => (
                            <div key={id} className="p-2">
                                <div
                                    className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                                    onClick={navigateToServiceList}
                                >
                                    <img
                                        src={img}
                                        alt={`professional service ${id + 1}`}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-4">
                                        <p className="font-semibold">Professional Service Listing {id + 1}</p>
                                        <p className="text-sm text-gray-500">
                                            Cardiologist / Residential Architect
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </section>

                <section className="py-12">
                    <div
                        className="relative h-[300px] rounded-xl overflow-hidden shadow-lg cursor-pointer"
                        onClick={navigateToServiceList}
                    >
                        <img
                            src="https://images.pexels.com/photos/5675402/pexels-photo-5675402.jpeg?auto=compress&cs=tinysrgb&w=1600"
                            alt="big-banner"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-start p-10">
                            <div className="text-left text-white max-w-md">
                                <h2 className="text-3xl font-bold mb-4">
                                    Find The Right Financial Partner
                                </h2>
                                <p className="mb-4">
                                    Connect with top-tier Chartered Accountants for audits, compliance, and wealth management.
                                </p>
                                <button
                                    className="bg-blue-600 px-6 py-2 rounded-lg cursor-pointer"
                                    onClick={e => { e.stopPropagation(); navigateToServiceList() }}
                                >
                                    Find Your CA Now
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-12">
                    <h2 className="text-2xl font-semibold mb-6">Client Success Stories</h2>
                    <Slider {...reviewSlider}>
                        {[
                            "The tax consultation was incredibly helpful and saved our business thousands. Highly recommend their CA services.",
                            "Our advocate provided excellent representation and achieved a favorable outcome for our complex legal matter.",
                            "The architect's design for our new office building was innovative, practical, and delivered on budget. Fantastic service.",
                            "I found a great specialist doctor who finally diagnosed my condition. A truly reliable platform for medical advice.",
                        ].map((review, id) => (
                            <div key={id} className="p-4">
                                <div
                                    className="bg-purple-100 p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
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
                                    <p className="mt-2 font-semibold">Verified Client {id + 1}</p>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </section>
            </div>
        </div>
    );
}