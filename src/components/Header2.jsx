import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiSearch,
  FiUser,
  FiX,
  FiHeart,
} from "react-icons/fi";
import logo from "/logo.png";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [vendorZoneOpen, setVendorZoneOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [mobileServiceOpen, setMobileServiceOpen] = useState(false);
  const [mobileVendorOpen, setMobileVendorOpen] = useState(false);

  const fixedRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleOpenLogin = () => {
    navigate("/login");
  };

  const services = [
    ["Real Estate", "/realestatehome"],
    ["Gym", "/gymhome"],
    ["Saloon", "/saloonhome"],
    ["Travel Agency", "/travelhome"],
    ["Finance", "/financehome"],
    ["Tech Industry", "/techindustryhome"],
    ["Hospitality", "/hotelhome"],
    ["Healthcare", "/helthcarehome"],
    ["Education", "/educationhome"],
    ["Professional", "/professionalhome"],
    ["Workplace", "/workplacehome"],
  ];

  return (
    <header className="w-full mb-20 sm:mb-0">
      {/* Top Bar */}
      <div className="hidden md:block bg-gray-100 text-xs text-gray-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span>USD $</span>
            <span>English</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gray-900">Help</a>
            <a href="#" className="hover:text-gray-900">Track Order</a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div
        ref={fixedRef}
        className={`fixed top-0 inset-x-0 z-40 bg-white w-full transition-all duration-300 ${scrolled ? "shadow-sm" : ""}`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Mobile Menu Button */}
              <button
                className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md ring-1 ring-gray-300"
                onClick={() => setMenuOpen(true)}
                aria-label="Open Menu"
              >
                <FiMenu className="h-5 w-5" />
              </button>

              {/* Logo */}
              <Link to="/" className="flex items-center gap-2">
                <img src={logo} alt="Logo" className="h-15 w-15" />
                <span className="font-semibold text-gray-900">Service</span>
              </Link>
            </div>

            {/* Search Bar (Desktop) */}
            <div className="flex-1 max-w-3xl mx-4 hidden md:flex">
              <div className="flex w-full ring-1 ring-gray-300 rounded-md overflow-hidden">
                <input className="flex-1 px-3 py-2 text-sm outline-none" placeholder="Search for items..." />
                <button className="px-4 bg-blue-600 text-white text-sm hover:bg-blue-700 inline-flex items-center gap-2" aria-label="Search">
                  <FiSearch className="h-4 w-4" />
                  <span className="hidden sm:inline">Search</span>
                </button>
              </div>
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center gap-2 md:gap-3">
              <button className="hidden md:inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm ring-1 ring-gray-300 hover:bg-gray-50">
                <FiHeart className="h-4 w-4" />
                <span className="text-xs">0</span>
              </button>

              <button
                onClick={handleOpenLogin}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-gray-300 hover:bg-gray-50"
              >
                <FiUser className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-3">
            <div className="flex w-full ring-1 ring-gray-300 rounded-md overflow-hidden">
              <button className="inline-flex items-center px-3 text-sm bg-gray-50 border-r border-gray-200">
                <FiMenu className="h-4 w-4 mr-2" />
                Categories
              </button>
              <input className="flex-1 px-3 py-2 text-sm outline-none" placeholder="Search for items..." />
              <button className="px-3 bg-blue-600 text-white text-sm inline-flex items-center gap-2">
                <FiSearch />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div style={{ height: 35 }} />

      {/* Bottom Nav (Desktop) */}
      <div className="hidden md:block bg-blue-800 text-white relative z-30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <div className="h-12 flex items-center gap-6">
            <nav className="flex items-center gap-6 text-sm relative">
              <Link to="/" className="hover:text-blue-200">Home</Link>

              {/* SERVICES DROPDOWN (ON CLICK) */}
              <div className="relative">
                <button
                  onClick={() => {
                    setServiceOpen(!serviceOpen);
                    setVendorZoneOpen(false);
                  }}
                  className="hover:text-blue-200 font-medium flex items-center gap-1"
                >
                  Services
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${serviceOpen ? "rotate-180" : "rotate-0"}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {serviceOpen && (
                  <div className="absolute left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50 text-gray-700">
                    {services.map(([title, path]) => (
                      <Link
                        key={path}
                        to={path}
                        className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-600"
                      >
                        {title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/brandlist" className="hover:text-blue-200">About Us</Link>
              <Link to="/Offer" className="hover:text-blue-200">Contact Us</Link>
              <Link to="/sellerlist" className="hover:text-blue-200">All Vendors</Link>

              {/* VENDOR ZONE DROPDOWN */}
              <div className="relative">
                <button
                  onClick={() => {
                    setVendorZoneOpen(!vendorZoneOpen);
                    setServiceOpen(false);
                  }}
                  className="hover:text-blue-200 font-medium flex items-center gap-1"
                >
                  Vendor Zone
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${vendorZoneOpen ? "rotate-180" : "rotate-0"}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {vendorZoneOpen && (
                  <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50 text-gray-700">
                    <a href="/vendor-registration" className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-600">Become A Vendor</a>
                    <a href="/login" className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-600">Vendor Login</a>
                  </div>
                )}
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-opacity-40" onClick={() => setMenuOpen(false)}>
          <div
            className="absolute top-0 left-0 h-full w-68 bg-white shadow-lg p-4 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-1 items-center">
                <img src={logo} alt="Logo" className="h-10" />
                <span className="font-semibold text-gray-900">Service</span>
              </div>
              <button className="text-gray-600 hover:text-gray-900" onClick={() => setMenuOpen(false)}>
                <FiX className="h-6 w-6" />
              </button>
            </div>

            {/* Search */}
            <div className="mb-4">
              <div className="flex w-full ring-1 ring-gray-300 rounded-md overflow-hidden">
                <input type="text" placeholder="Search for items..." className="flex-1 px-3 py-2 text-sm outline-none" />
                <button className="px-3 bg-blue-600 text-white text-sm">
                  <FiSearch />
                </button>
              </div>
            </div>

            {/* Menu Links */}
            <nav className="flex flex-col space-y-2">
              <Link to="/" onClick={() => setMenuOpen(false)} className="text-gray-700 hover:text-blue-600">Home</Link>

              {/* MOBILE SERVICES DROPDOWN */}
              <div>
                <button
                  onClick={() => setMobileServiceOpen(!mobileServiceOpen)}
                  className="w-full text-left text-gray-700 hover:text-blue-600 flex justify-between items-center"
                >
                  <span>Services</span>
                  <svg
                    className={`w-4 h-4 transition-transform ${mobileServiceOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileServiceOpen && (
                  <div className="mt-2 ml-4 space-y-1">
                    {services.map(([title, path]) => (
                      <Link
                        key={path}
                        to={path}
                        onClick={() => setMenuOpen(false)}
                        className="block px-2 py-1 text-sm text-gray-700 hover:text-blue-600"
                      >
                        {title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* MOBILE VENDOR ZONE DROPDOWN */}
              <div>
                <button
                  onClick={() => setMobileVendorOpen(!mobileVendorOpen)}
                  className="w-full text-left text-gray-700 hover:text-blue-600 flex justify-between items-center"
                >
                  <span>Vendor Zone</span>
                  <svg
                    className={`w-4 h-4 transition-transform ${mobileVendorOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileVendorOpen && (
                  <div className="mt-2 ml-4 space-y-1">
                    <Link to="/vendor-registration" onClick={() => setMenuOpen(false)} className="block px-2 py-1 text-sm text-gray-700 hover:text-blue-600">Become a Vendor</Link>
                    <Link to="/login" onClick={() => setMenuOpen(false)} className="block px-2 py-1 text-sm text-gray-700 hover:text-blue-600">Vendor Login</Link>
                  </div>
                )}
              </div>

              <Link to="/brandlist" onClick={() => setMenuOpen(false)} className="text-gray-700 hover:text-blue-600">About Us</Link>
              <Link to="/Offer" onClick={() => setMenuOpen(false)} className="text-gray-700 hover:text-blue-600">Contact Us</Link>
              <Link to="/sellerlist" onClick={() => setMenuOpen(false)} className="text-gray-700 hover:text-blue-600">All Vendors</Link>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="text-gray-700 hover:text-blue-600">Login</Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
