import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import RelatedServiceSlider from "./RelatedService"; 
import {
  FaStar,
  FaMapMarkerAlt,
  FaBriefcase,
  FaPhoneAlt,
  FaWhatsapp,
} from 'react-icons/fa'; 

// Custom Icons (Unchanged)
const ClockIcon = ({ className = "w-4 h-4 mr-1 text-gray-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const UserIcon = ({ className = "absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const MailIcon = ({ className = "absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const PhoneIcon = ({ className = "absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.08 2h3a2 2 0 0 1 2 1.74 17.5 17.5 0 0 0 .81 4.96 2 2 0 0 1-1.07 2.13l-1.35.68a22.37 22.37 0 0 0 10.14 10.14l.68-1.35a2 2 0 0 1 2.13-1.07 17.5 17.5 0 0 0 4.96.81 2 2 0 0 1 1.74 2z" />
  </svg>
);

const MessageIcon = ({ className = "absolute left-3 top-3 w-5 h-5 text-gray-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const BriefcaseIcon = ({ className = "w-6 h-6 text-blue-600 flex-shrink-0 mt-1" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const MapPinIcon = ({ className = "w-6 h-6 text-blue-600 flex-shrink-0 mt-1" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ImageIconComponent = ({ className = "w-6 h-6 mr-2 text-blue-600" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </svg>
);

const StarIcon = ({ fill = true, className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

// Mock Data (Unchanged)
const mockServices = [
  { id: 1, name: "Men's Haircut + Hair Wash + Hair Styling", price: "299", duration: "45 Min", doing: "Free Consultation" },
  { id: 2, name: "Men's Haircut + Hair Wash + Beard Trimming/Shaving", price: "499", duration: "60 Min", doing: "Free Consultation" },
  { id: 3, name: "Women's Haircut + Hair Wash + Blow Dry", price: "499", duration: "60 Min", doing: "Free Consultation" },
  { id: 4, name: "Women's Facial + Clean-up", price: "999", duration: "75 Min", doing: "Free Consultation" },
  { id: 5, name: "Men's Wellspa with Ampoule", price: "799", duration: "60 Min", doing: "Free Consultation" },
  { id: 6, name: "Women's Manicure + Pedicure", price: "799", duration: "60 Min", doing: "Free Consultation" },
  { id: 7, name: "Women's Waxing (Full Arms + Underarms + Full Legs)", price: "800", duration: "90 Min", doing: "Free Consultation" },
  { id: 8, name: "Women's Wellspa with Ampoule (Mid Back Length)", price: "999", duration: "75 Min", doing: "Free Consultation" },
  { id: 9, name: "Men's Wellspa Color + Beard Trim", price: "1199", duration: "90 Min", doing: "Free Consultation" },
  { id: 10, name: "Women's Cherry Facial", price: "999", duration: "75 Min", doing: "Free Consultation" },
  { id: 11, name: "Women's Treatment (Platinum)", price: "1199", duration: "90 Min", doing: "Free Consultation" },
  { id: 12, name: "Women's Hair Color (Mid Length) + Haircut", price: "2799", duration: "180 Min", doing: "Free Consultation" },
  { id: 13, name: "Women's Treatment (Mid Back Length)", price: "1499", duration: "90 Min", doing: "Free Consultation" },
  { id: 14, name: "Women's Hair Smoothing/Straightening Treatment (Mid Back Length)", price: "2990", duration: "180 Min", doing: "Free Consultation" },
  { id: 15, name: "Women's Hair Color (Mid Length) + Global", price: "4000", duration: "240 Min", doing: "Free Consultation" },
];

const mockPhotos = [
  "https://placehold.co/800x600/F97316/ffffff?text=Hair+Style",
  "https://placehold.co/800x600/06B6D4/ffffff?text=Nails+Art",
  "https://placehold.co/800x600/10B981/ffffff?text=Spa+View",
  "https://placehold.co/800x600/EC4899/ffffff?text=Client+Result",
  "https://placehold.co/800x600/3B82F6/ffffff?text=Studio+Interior",
  "https://placehold.co/800x600/A855F7/ffffff?text=Product+Line",
];

// RecommendedCard Component (Unchanged)
const RecommendedCard = ({ service }) => (
  <div className="flex justify-between items-center p-4 border-b last:border-b-0 hover:bg-gray-50 transition duration-150">
    <div className="flex-grow pr-4">
      <h3 className="text-base font-semibold text-gray-800">{service.name}</h3>
      <p className="text-xs text-gray-500 mt-0.5">{service.doing}</p>
      <div className="text-xs text-gray-400 mt-1 flex items-center">
        <ClockIcon />
        <span>{service.duration}</span>
      </div>
    </div>
    <div className="flex items-center space-x-4 flex-shrink-0">
      <div className="text-lg font-bold text-blue-600">₹ {service.price}</div>
    </div>
  </div>
);

// InquiryForm Component (Unchanged)
const InquiryForm = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your inquiry! We will contact you soon.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  const InputField = ({ name, type = "text", placeholder, Icon: IconComponent }) => (
    <div className="mb-4">
      <div className="relative">
        <IconComponent className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type={type}
          id={name}
          name={name}
          value={form[name]}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 placeholder-gray-500 text-sm"
          required
        />
      </div>
    </div>
  );

  return (
    <div className="p-6 bg-white rounded-xl shadow-2xl border border-gray-300">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Service Inquiry</h2>
      <p className="text-sm text-gray-500 mb-3">
        Let us know how we can help you with your next booking.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField name="name" placeholder="Your Full Name" Icon={UserIcon} />
        <InputField name="email" type="email" placeholder="Email Address" Icon={MailIcon} />
        <InputField name="phone" placeholder="Phone Number" Icon={(props) => <PhoneIcon {...props} className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />} />
        <div>
          <div className="relative">
            <MessageIcon className="absolute left-3 top-4 w-5 h-5 text-gray-400" />
            <textarea
              id="message"
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about the service you are interested in..."
              className="w-full p-4 pl-10 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 resize-none text-sm placeholder-gray-500"
              required
            ></textarea>
          </div>
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg shadow-lg hover:bg-blue-700 transition duration-300"
        >
          Submit Inquiry
        </button>
      </form>
    </div>
  );
};

// SpaHeader Component (Unchanged from last responsive revision)
const SpaHeader = ({ handleOpenLightbox }) => {
  return (
    <div className="bg-white p-4 sm:p-6 border-b border-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-center">
        
        <div className="md:col-span-1 border p-4 rounded-lg shadow-md bg-white order-2 md:order-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 space-y-2 sm:space-y-0">
            <div className="flex items-center space-x-2">
              <span className="bg-green-600 text-white text-sm font-semibold px-2 py-0.5 rounded flex gap-1 items-center">
                4.8 <FaStar className="w-3 h-3 text-yellow-400 cursor-pointer" />
              </span>
              <span className="text-gray-500 text-xs">(125 Reviews)</span>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-gray-600 text-sm hidden sm:inline">Click to Rate:</span>
              <div className="flex space-x-1">
                <FaStar className="w-5 h-5 text-gray-300 cursor-pointer hover:text-yellow-400 transition" />
                <FaStar className="w-5 h-5 text-gray-300 cursor-pointer hover:text-yellow-400 transition" />
                <FaStar className="w-5 h-5 text-gray-300 cursor-pointer hover:text-yellow-400 transition" />
                <FaStar className="w-5 h-5 text-gray-300 cursor-pointer hover:text-yellow-400 transition" />
                <FaStar className="w-5 h-5 text-gray-300 cursor-pointer hover:text-yellow-400 transition" />
              </div>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-2">Business Name</h1>

          <div className="flex flex-wrap items-center space-x-4 text-sm text-gray-600 mb-4">
            <p className="flex items-center space-x-1">
              <FaMapMarkerAlt className="w-4 h-4 text-red-500" />
              <span>Vashi, Navi Mumbai</span>
            </p>
            <span className="hidden sm:inline-block text-gray-300">|</span>
            <p className="flex items-center space-x-1 mt-1 sm:mt-0">
              <FaBriefcase className="w-4 h-4 text-blue-500" />
              <span>4 Years in Business</span>
            </p>
          </div>
          <div className="mb-4">
              <span className="text-green-600 font-semibold text-sm">Open 24 Hrs</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-2 sm:space-y-0 mt-4">
            <a
              href="tel:08792067996"
              className="flex items-center justify-center space-x-2 bg-green-700 text-white text-base font-semibold py-2 px-4 rounded-lg hover:bg-green-800 transition flex-grow sm:flex-grow-0"
            >
              <FaPhoneAlt className="w-4 h-4" />
              <span>Call Now</span>
            </a>

            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="flex items-center justify-center space-x-2 border border-green-500 text-green-700 text-base font-semibold py-2 px-4 rounded-lg hover:bg-green-50 transition flex-grow sm:flex-grow-0"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div
          className="cursor-pointer w-full h-60 md:h-56 lg:h-60 border border-gray-300 bg-gray-100 overflow-hidden rounded order-1 md:order-2"
          onClick={() => handleOpenLightbox(0)}
        >
          <img
            src={mockPhotos[0]}
            alt="Main Image"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="space-y-3 order-3 md:order-3">
          <div
            className="w-full h-32 md:h-28 lg:h-32 border border-gray-300 bg-gray-100 overflow-hidden rounded cursor-pointer"
            onClick={() => handleOpenLightbox(1)}
          >
            <img
              src={mockPhotos[1]}
              alt="Second Image"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>

          <button
            type="button"
            onClick={() => handleOpenLightbox(0)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-2 rounded transition"
          >
            View All Photos ({mockPhotos.length})
          </button>
        </div>
      </div>
    </div>
  );
};

// DescriptionTab Component (Unchanged)
const DescriptionTab = () => (
  <div className="p-8 bg-white rounded-xl shadow-lg h-full border border-gray-200">
    <h2 className="text-3xl font-extrabold text-gray-900 mb-4 leading-tight">
      About Our Services
    </h2>
    <p className="text-md text-gray-600 mb-3 italic">
      "We are dedicated to transforming your vision of beauty into a reality through expert care and premium products."
    </p>
    <div className="space-y-6 text-gray-700">
      <p>
        Founded on the principle of personalized service, our salon has been a trusted name in the community for over a decade.
      </p>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="flex items-start space-x-3">
          <BriefcaseIcon />
          <div>
            <h3 className="font-bold text-gray-800">Master Certified Team</h3>
            <p className="text-sm text-gray-600">
              Our stylists and therapists hold international certifications.
            </p>
          </div>
        </div>
        <div className="flex items-start space-x-3">
          <MapPinIcon />
          <div>
            <h3 className="font-bold text-gray-800">Prime Location</h3>
            <p className="text-sm text-gray-600">
              Easily accessible in the heart of the city.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ReviewsTab Component (Unchanged)
const ReviewsTab = () => (
  <div className="p-8 bg-white rounded-xl shadow-lg h-full border border-gray-200">
    <h2 className="text-2xl font-bold text-gray-800 mb-4">Customer Reviews</h2>
    <div className="space-y-4">
      <div className="p-4 border rounded-lg bg-gray-50">
        <p className="font-semibold">Excellent Service!</p>
        <div className="flex text-yellow-500 text-sm my-1">
          <StarIcon className="w-4 h-4" />
          <StarIcon className="w-4 h-4" />
          <StarIcon className="w-4 h-4" />
          <StarIcon className="w-4 h-4" />
          <StarIcon className="w-4 h-4" />
        </div>
        <p className="text-sm text-gray-700">The haircut was perfect, and the staff was very friendly. Highly recommended!</p>
      </div>
      <div className="p-4 border rounded-lg bg-gray-50">
        <p className="font-semibold">Great Ambience</p>
        <div className="flex text-yellow-500 text-sm my-1">
          <StarIcon className="w-4 h-4" />
          <StarIcon className="w-4 h-4" />
          <StarIcon className="w-4 h-4" />
          <StarIcon className="w-4 h-4" />
          <StarIcon fill={false} className="w-4 h-4 fill-current text-gray-300" />
        </div>
        <p className="text-sm text-gray-700">A relaxing spa experience. Will definitely be back for a facial.</p>
      </div>
    </div>
  </div>
);

// ServicesTab Component (Unchanged)
const ServicesTab = () => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full border border-gray-200">
    <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
      <h2 className="text-xl font-bold text-gray-800">Available Services</h2>
      <p className="text-sm text-blue-600 cursor-pointer hover:underline">View All</p>
    </div>
    <div className="overflow-y-auto max-h-[70vh] lg:max-h-[calc(100vh-250px)]">
      {mockServices.map((service) => (
        <RecommendedCard key={service.id} service={service} />
      ))}
    </div>
  </div>
);

// PhotosTab Component (Unchanged)
const PhotosTab = ({ handleOpenLightbox }) => {
  return (
    <div className="p-6 bg-white rounded-xl shadow-lg h-full border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-3 flex items-center">
        <ImageIconComponent />
        Photo Gallery
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {mockPhotos.map((url, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition duration-300 transform hover:scale-[1.03] aspect-square cursor-pointer"
            onClick={() => handleOpenLightbox(i)}
          >
            <img
              src={url}
              alt={`Service ${i + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

// Main Services Component
const Services = () => {
  const [activeTab, setActiveTab] = useState("services");
  const [openLightbox, setOpenLightbox] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const handleOpenLightbox = (index = 0) => {
    setLightboxIndex(index);
    setOpenLightbox(true);
  };

  const tabs = [
    { id: "services", label: "SERVICES", content: <ServicesTab /> },
    { id: "description", label: "DESCRIPTION", content: <DescriptionTab /> },
    { id: "reviews", label: "REVIEWS", content: <ReviewsTab /> },
    { id: "photos", label: "PHOTOS", content: <PhotosTab handleOpenLightbox={handleOpenLightbox} /> },
  ];

  const ActiveContent = tabs.find((t) => t.id === activeTab)?.content;

  return (
    <div className="min-h-screen bg-gray-100 font-sans p-4 md:p-8">

      {/* Header Box */}
      <div className="w-full bg-white border border-gray-300 rounded-lg shadow-sm mb-4 p-4">
        <h1 className="text-2xl font-bold text-gray-800">Our Services</h1>
        <p className="text-gray-600 mt-1 text-sm">
          Explore a variety of services we offer to meet your needs.
        </p>
      </div>

      {/* Spa Header Component */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-6">
        <SpaHeader handleOpenLightbox={handleOpenLightbox} />
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">

        {/* Left Column (Tabs and Content) */}
        <div className="lg:col-span-2 space-y-6 order-2 lg:order-1">
          
          {/* 🚀 RESPONSIVE FIX: Tab Navigation 
            1. Reduced padding to px-3 py-1 on small screens.
            2. Ensured text size remains small (text-xs) on mobile.
            3. Added a thin border to the wrapper for better aesthetics.
          */}
          <div className="bg-white rounded-xl shadow-lg p-1.5 flex justify-start overflow-x-auto whitespace-nowrap space-x-1 sm:space-x-2 mb-3 border border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  text-xs sm:text-sm font-semibold rounded-lg transition duration-300 ease-in-out uppercase flex-shrink-0
                  ${activeTab === tab.id
                    ? "bg-blue-600 text-white shadow-md px-3 py-1 sm:px-4 sm:py-2"
                    : "text-gray-600 hover:bg-gray-100 px-3 py-1 sm:px-4 sm:py-2"
                  } 
                `} 
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="w-full min-h-[400px]">
            {ActiveContent}
          </div>

        </div>

        {/* Right Column (Inquiry Form) */}
        <div className="lg:col-span-1 order-1 lg:order-2">
          <InquiryForm />
        </div>

      </div>
      
      {/* Related Service Slider (assumed component) */}
      <div className="mt-8">
        <RelatedServiceSlider />
      </div>

      {/* Lightbox Component */}
      <Lightbox
        open={openLightbox}
        close={() => setOpenLightbox(false)}
        index={lightboxIndex}
        slides={mockPhotos.map((src) => ({ src }))}
        carousel={{ finite: true }}
      />
    </div>
  );
};

export default Services;