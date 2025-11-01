import React from "react";
import Slider from "react-slick";
// ✅ REQUIRED: Import useNavigate for actual routing
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import {
    FaQuoteLeft,
    FaStar,
    FaHospitalSymbol, // Hospital/Facilities
    FaUserMd, // Medical/Doctors
    FaFlask, // Lab/Testing
} from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Function name: HealthcareHome
export default function HealthcareHome() {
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

    // 🩺 Image content for Healthcare Platform (Unchanged)
    const hospitalServicesImages = [
        "https://images.pexels.com/photos/5400570/pexels-photo-5400570.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/3376788/pexels-photo-3376788.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/7176313/pexels-photo-7176313.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/3845814/pexels-photo-3845814.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/3845842/pexels-photo-3845842.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/2085302/pexels-photo-2085302.jpeg?auto=compress&cs=tinysrgb&w=400",
    ];

    const medicalPracticeImages = [
        "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/39866/doctor-medical-hospital-health-care-39866.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/4167544/pexels-photo-4167544.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/6693895/pexels-photo-6693895.jpeg?auto=compress&cs=tinysrgb&w=400",
    ];

    const labTestingImages = [
        "https://images.pexels.com/photos/3845663/pexels-photo-3845663.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/672358/pexels-photo-672358.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/3845700/pexels-photo-3845700.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/3845642/pexels-photo-3845642.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/3683050/pexels-photo-3683050.jpeg?auto=compress&cs=tinysrgb&w=400",
        "https://images.pexels.com/photos/3845668/pexels-photo-3845668.jpeg?auto=compress&cs=tinysrgb&w=400",
    ];

    // ✅ CONFIRMED: These labels appear in the banner above the search bar
    const searchCategories = [
        { label: "Hospital (Type)" },
        { label: "Medical (Type)" },
        { label: "Lab (Radiology, Pathology)" },
    ];

    const [selectedCity, setSelectedCity] = React.useState("Ahmedabad");
    const [showCities, setShowCities] = React.useState(false);
    return (
        <div className="bg-gray-50">
            {/* 🎯 Hero Banner */}
            <section className="relative w-full h-[540px]">
                <img
                    src="https://images.pexels.com/photos/4167541/pexels-photo-4167541.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="healthcare-banner"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-blue-900/60"></div>

                {/* Search Box with Categories ABOVE it */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
                    {/* Title */}
                    <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
                        Find the Best Doctors and Healthcare Services Near You
                    </h2>
                    <p className="text-blue-100 text-xs sm:text-sm md:text-base mb-6 max-w-[90%] sm:max-w-[80%]">
                        <span className="font-semibold">300+</span> verified doctors and{" "}
                        <span className="font-semibold">150+</span> healthcare centers to take care of your health and well-being!
                    </p>

                    {/* Tabs */}
                    <div className="bg-[#00000080] text-white rounded-2xl flex items-center justify-start sm:justify-center gap-4 sm:gap-6 px-4 py-3 w-[95%] sm:w-[85%] md:w-[70%] lg:w-[60%] overflow-x-auto scrollbar-hide">
                        {["DOCTORS", "HOSPITALS", "CLINICS", "PHARMACIES", "ONLINE CONSULTATION"].map(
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
                                placeholder="Search for doctor, hospital, or clinic"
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

            {/* 💚 Our Core Healthcare Commitments (Features) */}
            <section className="relative z-20 -mt-16">
                <div className="relative bg-blue-100 rounded-tl-[80px] rounded-tr-[80px] py-16">
                    <div className="max-w-6xl mx-auto px-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            {[
                                {
                                    icon: <FaHospitalSymbol className="text-4xl text-blue-600" />,
                                    title: "State-of-the-Art Facilities",
                                    text: "Modern hospitals equipped with the latest technology for comprehensive care.",
                                    bg: "bg-white",
                                },
                                {
                                    icon: <FaUserMd className="text-4xl text-green-600" />,
                                    title: "Certified Medical Experts",
                                    text: "Access to a network of highly skilled and specialized doctors and surgeons.",
                                    bg: "bg-white",
                                },
                                {
                                    icon: <FaFlask className="text-4xl text-pink-600" />,
                                    title: "Accurate Diagnostics",
                                    text: "Reliable pathology and radiology services for precise and timely results.",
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
                {/* 🏥 Hospital Services (Type) */}
                <section className="py-10">
                    <h2 className="text-2xl font-semibold mb-4">Our Featured Hospital Services</h2>
                    <Slider {...categorySlider}>
                        {hospitalServicesImages.map((img, id) => (
                            <div key={id} className="p-2">
                                <div
                                    className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                                    // 🎯 Redirection applied
                                    onClick={navigateToServiceList}
                                >
                                    <img
                                        src={img}
                                        alt={`hospital service ${id + 1}`}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-4">
                                        <p className="font-semibold">Advanced Cardiac Unit {id + 1}</p>
                                        <p className="text-sm text-gray-500">
                                            View Specialties
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </section>

                {/* 👨‍⚕️ Medical Practice (Type) */}
                <section className="py-10">
                    <h2 className="text-2xl font-semibold mb-4">Book a Medical Consultation</h2>
                    <Slider {...categorySlider}>
                        {medicalPracticeImages.map((img, id) => (
                            <div key={id} className="p-2">
                                <div
                                    className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                                    // 🎯 Redirection applied
                                    onClick={navigateToServiceList}
                                >
                                    <img
                                        src={img}
                                        alt={`medical practice ${id + 1}`}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-4">
                                        <p className="font-semibold">Dr. Specialist Name {id + 1}</p>
                                        <p className="text-sm text-gray-500">
                                            General Physician (5+ Years Exp)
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
                            className="relative h-[280px] rounded-xl overflow-hidden shadow-lg cursor-pointer"
                            // 🎯 Redirection applied
                            onClick={navigateToServiceList}
                        >
                            <img
                                src="https://images.pexels.com/photos/4021779/pexels-photo-4021779.jpeg?auto=compress&cs=tinysrgb&w=1600"
                                alt="banner1"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center p-6">
                                <div className="text-white max-w-sm">
                                    <h2 className="text-2xl font-bold mb-3">
                                        Book Your Annual Check-up
                                    </h2>
                                    <button
                                        className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer"
                                        // 🎯 Redirection applied
                                        onClick={e => { e.stopPropagation(); navigateToServiceList() }}
                                    >
                                        Schedule Now
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div
                            className="relative h-[280px] rounded-xl overflow-hidden shadow-lg cursor-pointer"
                            // 🎯 Redirection applied
                            onClick={navigateToServiceList}
                        >
                            <img
                                src="https://images.pexels.com/photos/3845802/pexels-photo-3845802.jpeg?auto=compress&cs=tinysrgb&w=1600"
                                alt="banner2"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-end p-6">
                                <div className="text-right text-white max-w-sm">
                                    <h2 className="text-2xl font-bold mb-3">
                                        24/7 Emergency Care
                                    </h2>
                                    <button
                                        className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer"
                                        // 🎯 Redirection applied
                                        onClick={e => { e.stopPropagation(); navigateToServiceList() }}
                                    >
                                        Contact Emergency
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 🔬 Lab Services (Radiology, Pathology) */}
                <section className="py-10">
                    <h2 className="text-2xl font-semibold mb-4">Diagnostic Lab Services</h2>
                    <Slider {...categorySlider}>
                        {labTestingImages.map((img, id) => (
                            <div key={id} className="p-2">
                                <div
                                    className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                                    // 🎯 Redirection applied
                                    onClick={navigateToServiceList}
                                >
                                    <img
                                        src={img}
                                        alt={`lab service ${id + 1}`}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-4">
                                        <p className="font-semibold">Full Radiology Panel {id + 1}</p>
                                        <p className="text-sm text-gray-500">
                                            Walk-in Available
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
                        className="relative h-[300px] rounded-xl overflow-hidden shadow-lg cursor-pointer"
                        // 🎯 Redirection applied
                        onClick={navigateToServiceList}
                    >
                        <img
                            src="https://images.pexels.com/photos/3845672/pexels-photo-3845672.jpeg?auto=compress&cs=tinysrgb&w=1600"
                            alt="big-banner"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-start p-10">
                            <div className="text-left text-white max-w-md">
                                <h2 className="text-3xl font-bold mb-4">
                                    Seamless Care, Right at Your Fingertips
                                </h2>
                                <p className="mb-4">
                                    Manage appointments, view results, and connect with your care team through our secure online portal.
                                </p>
                                <button
                                    className="bg-blue-600 px-6 py-2 rounded-lg cursor-pointer"
                                    // 🎯 Redirection applied
                                    onClick={e => { e.stopPropagation(); navigateToServiceList() }}
                                >
                                    Access Patient Portal
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ⭐ Reviews Section */}
                <section className="py-12">
                    <h2 className="text-2xl font-semibold mb-6">Patient Testimonials</h2>
                    <Slider {...reviewSlider}>
                        {[
                            "The hospital facilities were clean and the nursing staff provided exceptional care during my recovery.",
                            "Booking a doctor's appointment was incredibly easy, and the consultation was thorough and helpful.",
                            "I received my lab results quickly and accurately. The radiology technicians were professional and comforting.",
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