import React from "react";
import Slider from "react-slick";
// 🚨 IMPORTANT: Use useNavigate to enable actual routing 🚨
import { useNavigate } from "react-router-dom";

import { FiSearch } from "react-icons/fi";
import {
    FaQuoteLeft,
    FaStar,
    FaGraduationCap, // School/University (formerly FaHospitalSymbol)
    FaChalkboardTeacher, // Class/Courses (formerly FaUserMd)
    FaBookOpen, // Learning/Tutoring (formerly FaFlask)
} from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Function name: EducationHome
export default function EducationHome() {
    // Initialize the navigation hook
    const navigate = useNavigate();

    // 🎯 Single Redirection Function (assuming the target route is "/servicelist" as in the example)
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

    // 🎓 UPDATED Image content for Education Platform
    const schoolImages = [
        // 1. School Classroom
        "https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=400",
        // 2. Library/Study Hall
        "https://images.pexels.com/photos/1597505/pexels-photo-1597505.jpeg?auto=compress&cs=tinysrgb&w=400",
        // 3. Playground/Outdoor Activity
        "https://images.pexels.com/photos/1077757/pexels-photo-1077757.jpeg?auto=compress&cs=tinysrgb&w=400",
        // 4. Science Lab
        "https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=400",
        // 5. School Auditorium/Events
        "https://images.pexels.com/photos/3184310/pexels-photo-3184310.jpeg?auto=compress&cs=tinysrgb&w=400",
        // 6. University Campus View
        "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=400",
    ];

    const classCourseImages = [
        // 1. Online Learning/Webinar
        "https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=400",
        // 2. Coding/Tech Workshop
        "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=400",
        // 3. Art Class/Creative Course
        "https://images.pexels.com/photos/2048548/pexels-photo-2048548.jpeg?auto=compress&cs=tinysrgb&w=400",
        // 4. Language Lesson
        "https://images.pexels.com/photos/4050291/pexels-photo-4050291.jpeg?auto=compress&cs=tinysrgb&w=400",
        // 5. Lecture Hall/Seminar
        "https://images.pexels.com/photos/301988/pexels-photo-301988.jpeg?auto=compress&cs=tinysrgb&w=400",
        // 6. Graduation/Achievement
        "https://images.pexels.com/photos/256498/pexels-photo-256498.jpeg?auto=compress&cs=tinysrgb&w=400",
    ];

    const tutoringAdmissionImages = [
        // 1. One-on-one Tutoring
        "https://images.pexels.com/photos/5212356/pexels-photo-5212356.jpeg?auto=compress&cs=tinysrgb&w=400",
        // 2. Exam Prep/Testing
        "https://images.pexels.com/photos/4145353/pexels-photo-4145353.jpeg?auto=compress&cs=tinysrgb&w=400",
        // 3. Mentorship/Guidance
        "https://images.pexels.com/photos/6683000/pexels-photo-6683000.jpeg?auto=compress&cs=tinysrgb&w=400",
        // 4. College Application/Admissions help
        "https://images.pexels.com/photos/6325984/pexels-photo-6325984.jpeg?auto=compress&cs=tinysrgb&w=400",
        // 5. Group Study Session
        "https://images.pexels.com/photos/5940721/pexels-photo-5940721.jpeg?auto=compress&cs=tinysrgb&w=400",
        // 6. Certificate/Success
        "https://images.pexels.com/photos/3771077/pexels-photo-3771077.jpeg?auto=compress&cs=tinysrgb&w=400",
    ];

    // 📝 Category text for the Hero Banner
    const searchCategories = [
        { label: "School (K-12)" },
        { label: "Class (Courses)" },
        { label: "Tutoring (Admissions)" },
    ];

    const [selectedCity, setSelectedCity] = React.useState("Ahmedabad");
    const [showCities, setShowCities] = React.useState(false);

    return (
        <div className="bg-gray-50">
            {/* 🎯 Hero Banner */}
            <section className="relative w-full h-[540px]">
                <img
                    src="https://images.pexels.com/photos/207691/pexels-photo-207691.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="education-banner"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-blue-900/60"></div>

                {/* Search Box with Categories above it */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
                    {/* Title */}
                    <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
                        Find the Best Courses and Tutors Near You
                    </h2>
                    <p className="text-blue-100 text-xs sm:text-sm md:text-base mb-6 max-w-[90%] sm:max-w-[80%]">
                        <span className="font-semibold">1K+</span> verified tutors and{" "}
                        <span className="font-semibold">500+</span> courses to boost your career and knowledge!
                    </p>

                    {/* Tabs */}
                    <div className="bg-[#00000080] text-white rounded-2xl flex items-center justify-start sm:justify-center gap-4 sm:gap-6 px-4 py-3 w-[95%] sm:w-[85%] md:w-[70%] lg:w-[60%] overflow-x-auto scrollbar-hide">
                        {["COURSES", "TUTORS", "SCHOOLS", "COLLEGES", "ONLINE CLASSES"].map(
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
                                placeholder="Search for course, tutor, or institute"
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

            {/* 💡 Core Educational Pillars (Features) */}
            <section className="relative z-20 -mt-16">
                <div className="relative bg-blue-100 rounded-tl-[80px] rounded-tr-[80px] py-16">
                    <div className="max-w-6xl mx-auto px-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            {[
                                {
                                    icon: <FaGraduationCap className="text-4xl text-blue-600" />,
                                    title: "Accredited Institutions",
                                    text: "Access top-rated schools, colleges, and universities worldwide.",
                                    bg: "bg-white",
                                },
                                {
                                    icon: <FaChalkboardTeacher className="text-4xl text-green-600" />,
                                    title: "Expert-Led Courses",
                                    text: "Learn from industry experts through engaging classes and online modules.",
                                    bg: "bg-white",
                                },
                                {
                                    icon: <FaBookOpen className="text-4xl text-pink-600" />,
                                    title: "Personalized Support",
                                    text: "One-on-one tutoring and dedicated admission guidance for every student.",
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
                {/* 🏫 School & University Listings */}
                <section className="py-10">
                    <h2 className="text-2xl font-semibold mb-4">Featured Schools and Institutions</h2>
                    <Slider {...categorySlider}>
                        {schoolImages.map((img, id) => (
                            <div key={id} className="p-2">
                                <div
                                    className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                                    // 🎯 Redirection applied
                                    onClick={navigateToServiceList}
                                >
                                    <img
                                        src={img}
                                        alt={`school campus ${id + 1}`}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-4">
                                        <p className="font-semibold">Ivy League Prep Academy {id + 1}</p>
                                        <p className="text-sm text-gray-500">
                                            View Admissions Info
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </section>

                {/* 💻 Online Classes and Courses */}
                <section className="py-10">
                    <h2 className="text-2xl font-semibold mb-4">Popular Online Classes & Certifications</h2>
                    <Slider {...categorySlider}>
                        {classCourseImages.map((img, id) => (
                            <div key={id} className="p-2">
                                <div
                                    className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                                    // 🎯 Redirection applied
                                    onClick={navigateToServiceList}
                                >
                                    <img
                                        src={img}
                                        alt={`course listing ${id + 1}`}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-4">
                                        <p className="font-semibold">Mastering Python Course {id + 1}</p>
                                        <p className="text-sm text-gray-500">
                                            Enroll Today | 4.9 Stars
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
                                src="https://images.pexels.com/photos/3401403/pexels-photo-3401403.jpeg?auto=compress&cs=tinysrgb&w=1600"
                                alt="banner1"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center p-6">
                                <div className="text-white max-w-sm">
                                    <h2 className="text-2xl font-bold mb-3">
                                        Back to School Enrollment Open
                                    </h2>
                                    <button
                                        className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer"
                                        // 🎯 Redirection applied
                                        onClick={navigateToServiceList}
                                    >
                                        Register Now
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="relative h-[280px] rounded-xl overflow-hidden shadow-lg">
                            <img
                                src="https://images.pexels.com/photos/5905580/pexels-photo-5905580.jpeg?auto=compress&cs=tinysrgb&w=1600"
                                alt="banner2"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-end p-6">
                                <div className="text-right text-white max-w-sm">
                                    <h2 className="text-2xl font-bold mb-3">
                                        Free Trial for Any Course
                                    </h2>
                                    <button
                                        className="bg-blue-600 px-5 py-2 rounded-lg cursor-pointer"
                                        // 🎯 Redirection applied
                                        onClick={navigateToServiceList}
                                    >
                                        Start Learning
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 📚 Tutoring and Admissions Services */}
                <section className="py-10">
                    <h2 className="text-2xl font-semibold mb-4">One-on-One Tutoring & Admissions Support</h2>
                    <Slider {...categorySlider}>
                        {tutoringAdmissionImages.map((img, id) => (
                            <div key={id} className="p-2">
                                <div
                                    className="bg-white shadow rounded-lg hover:shadow-lg transition cursor-pointer"
                                    // 🎯 Redirection applied
                                    onClick={navigateToServiceList}
                                >
                                    <img
                                        src={img}
                                        alt={`tutoring service ${id + 1}`}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-4">
                                        <p className="font-semibold">Math Exam Prep (Grade 12) {id + 1}</p>
                                        <p className="text-sm text-gray-500">
                                            Find a Tutor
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
                            src="https://images.pexels.com/photos/5905708/pexels-photo-5905708.jpeg?auto=compress&cs=tinysrgb&w=1600"
                            alt="big-banner"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-start p-10">
                            <div className="text-left text-white max-w-md">
                                <h2 className="text-3xl font-bold mb-4">
                                    Transform Your Future with Lifelong Learning
                                </h2>
                                <p className="mb-4">
                                    Access flexible schedules, globally recognized certifications, and a community of motivated learners.
                                </p>
                                <button
                                    className="bg-blue-600 px-6 py-2 rounded-lg cursor-pointer"
                                    // 🎯 Redirection applied
                                    onClick={navigateToServiceList}
                                >
                                    Explore All Programs
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ⭐ Reviews Section */}
                <section className="py-12">
                    <h2 className="text-2xl font-semibold mb-6">Student Testimonials</h2>
                    <Slider {...reviewSlider}>
                        {[
                            "The online classes were incredibly engaging and the material was easy to follow. I learned so much!",
                            "My child's grades improved dramatically thanks to the personalized tutoring sessions. Highly recommend.",
                            "The university admission guidance was key to getting into my top choice school. Excellent service and support.",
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
                                    <p className="mt-2 font-semibold">Successful Learner {id + 1}</p>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </section>
            </div>
        </div>
    );
}