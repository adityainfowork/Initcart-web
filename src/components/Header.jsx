import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiSearch,
  FiUser,
  FiShoppingCart,
  FiX,
  FiHeart,
  FiChevronRight,
  FiChevronDown,
} from "react-icons/fi";
import logo from "/logo.png";

// --- Category Data ---
const categoriesData = [
  {
    name: "Men’s Fashion",
    subcategories: [
      { title: "Clothing", img: "https://6valley.6amtech.com/public/assets/front-end/img/clothing.png" },
      { title: "Footwear", img: "https://6valley.6amtech.com/public/assets/front-end/img/footwear.png" },
      { title: "Watches", img: "https://6valley.6amtech.com/public/assets/front-end/img/watch.png" },
      { title: "Eyewear", img: "https://6valley.6amtech.com/public/assets/front-end/img/eyewear.png" },
      { title: "Accessories", img: "https://6valley.6amtech.com/public/assets/front-end/img/accessories.png" },
    ],
  },
  {
    name: "Women’s Fashion",
    subcategories: [
      { title: "Dresses", img: "https://6valley.6amtech.com/public/assets/front-end/img/dress.png" },
      { title: "Jewelry", img: "https://6valley.6amtech.com/public/assets/front-end/img/jewelry.png" },
      { title: "Handbags", img: "https://6valley.6amtech.com/public/assets/front-end/img/bag.png" },
      { title: "Cosmetics", img: "https://6valley.6amtech.com/public/assets/front-end/img/cosmetic.png" },
      { title: "Footwear", img: "https://6valley.6amtech.com/public/assets/front-end/img/footwear.png" },
    ],
  },
  {
    name: "Electronics",
    subcategories: [
      { title: "Mobiles", img: "https://6valley.6amtech.com/public/assets/front-end/img/mobile.png" },
      { title: "Laptops", img: "https://6valley.6amtech.com/public/assets/front-end/img/laptop.png" },
      { title: "Headphones", img: "https://6valley.6amtech.com/public/assets/front-end/img/headphone.png" },
      { title: "Cameras", img: "https://6valley.6amtech.com/public/assets/front-end/img/camera.png" },
      { title: "Smart Watches", img: "https://6valley.6amtech.com/public/assets/front-end/img/smart-watch.png" },
    ],
  },
  {
    name: "Home & Living",
    subcategories: [
      { title: "Furniture", img: "https://6valley.6amtech.com/public/assets/front-end/img/furniture.png" },
      { title: "Decor", img: "https://6valley.6amtech.com/public/assets/front-end/img/decor.png" },
      { title: "Kitchen", img: "https://6valley.6amtech.com/public/assets/front-end/img/kitchen.png" },
      { title: "Lighting", img: "https://6valley.6amtech.com/public/assets/front-end/img/lighting.png" },
      { title: "Storage", img: "https://6valley.6amtech.com/public/assets/front-end/img/storage.png" },
    ],
  },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [vendorZoneOpen, setVendorZoneOpen] = useState(false);
  const [mobileVendorOpen, setMobileVendorOpen] = useState(false);

  // --- Cart State (NEW) ---
  const [showCart, setShowCart] = useState(false); 

  // Mega-Menu States
  const [showCategories, setShowCategories] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState(categoriesData[0].name);

  const fixedRef = useRef(null);
  const [fixedHeight, setFixedHeight] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const measure = () => {
      // Adjusted this useEffect to calculate the height of the fixed header *after* rendering the content, 
      // but the explicit spacer div height is set to '35' later. We'll use the fixedHeight variable if needed later.
      if (fixedRef.current) setFixedHeight(fixedRef.current.clientHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const handleOpenLogin = () => {
    navigate("/login");
  };

  const getSubcategories = (categoryName) => {
    const category = categoriesData.find((c) => c.name === categoryName);
    return category ? category.subcategories : [];
  };

  // --- Demo Cart Data (NEW) ---
  const cartItems = [
    {
      id: 1,
      title: "Beauty Jelly Lipstick",
      price: 32.0,
      qty: 1,
      img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2022-06-19-62aec7bdbb16b.png",
    },
  ];
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);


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
              <button
                className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md ring-1 ring-gray-300"
                onClick={() => setMenuOpen(true)}
                aria-label="Open Menu"
              >
                <FiMenu className="h-5 w-5" />
              </button>
              <Link to="/" className="flex items-center gap-2">
                <img src={logo} alt="Logo" className="h-15 w-15" />
                <span className="font-semibold text-gray-900">InitCart</span>
              </Link>
            </div>

            <div className="flex-1 max-w-3xl mx-4 hidden md:flex">
              <div className="flex w-full ring-1 ring-gray-300 rounded-md overflow-hidden">
                <input className="flex-1 px-3 py-2 text-sm outline-none" placeholder="Search for items..." />
                <button className="px-4 bg-blue-600 text-white text-sm hover:bg-blue-700 inline-flex items-center gap-2" aria-label="Search">
                  <FiSearch className="h-4 w-4" />
                  <span className="hidden sm:inline">Search</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-3 relative">
              <button className="hidden md:inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm ring-1 ring-gray-300 hover:bg-gray-50">
                <FiHeart className="h-4 w-4" />
                <span className="text-xs">0</span>
              </button>

              {/* --- START OF COPIED CART CODE --- */}
              <div
                className="relative hidden md:inline-flex"
                onMouseEnter={() => setShowCart(true)}
                onMouseLeave={() => setShowCart(false)}
              >
                <Link to="/cart" className="h-9 flex items-center gap-2 rounded-md px-3 text-sm ring-1 ring-gray-300 hover:bg-gray-50">
                  <FiShoppingCart className="h-4 w-4" />
                  <span className="text-xs">{cartItems.length}</span>
                </Link>

                {showCart && (
                  <div className="absolute right-0 top-10 w-[380px] bg-white border border-gray-200 rounded-lg shadow-2xl transition-all duration-300 transform origin-top-right z-50">
                    <div className="flex justify-between items-center border-b px-5 py-3 bg-gray-50 rounded-t-lg">
                      <h4 className="text-sm font-semibold text-gray-700">Shopping Cart</h4>
                      <button onClick={() => setShowCart(false)} className="text-gray-500 hover:text-gray-700"><FiX className="h-4 w-4" /></button>
                    </div>
                    <div className="max-h-[300px] overflow-y-auto">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex items-center justify-between px-5 py-3 border-b last:border-none hover:bg-gray-50 transition">
                          <div className="flex items-center gap-3">
                            <img src={item.img} alt={item.title} className="w-16 h-16 rounded object-cover border" />
                            <div>
                              <h5 className="text-sm font-medium text-gray-800 leading-snug">{item.title}</h5>
                              <p className="text-xs text-gray-500 mt-0.5">${item.price.toFixed(2)}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="px-5 py-4 border-t bg-gray-50 rounded-b-lg">
                      <div className="flex items-center justify-between text-sm mb-3">
                        <span className="text-gray-600">Subtotal :</span>
                        <span className="font-semibold text-gray-900">${subtotal.toFixed(2)}</span>
                      </div>
                      <Link to="/checkout" className="block w-full text-sm bg-blue-600 text-white font-medium rounded-md py-2.5 text-center hover:bg-blue-700 transition">Proceed To Checkout</Link>
                    </div>
                  </div>
                )}
              </div>
              {/* --- END OF COPIED CART CODE --- */}

              <button
                onClick={handleOpenLogin}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-gray-300 hover:bg-gray-50"
                aria-label="Account"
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

      {/* Bottom Nav */}
      <div className="hidden md:block bg-blue-800 text-white relative z-30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <div className="h-12 flex items-center gap-6">
            {/* Categories */}
            <div className="h-full z-50" onMouseEnter={() => setShowCategories(true)} onMouseLeave={() => setShowCategories(false)}>
              <button className="inline-flex items-center gap-2 rounded-md bg-blue-700 hover:bg-blue-600 px-3 py-2 text-sm h-full">
                <FiMenu className="h-4 w-4" />
                <span>Categories</span>
              </button>
            </div>

            {/* Mega Menu */}
            {showCategories && (
              <div
                className="absolute top-full left-0 right-0 flex bg-white border border-gray-200 shadow-lg h-[400px] overflow-hidden text-gray-800 z-40"
                onMouseEnter={() => setShowCategories(true)}
                onMouseLeave={() => {
                  setShowCategories(false);
                  setHoveredCategory(categoriesData[0].name);
                }}
              >
                <div className="w-64 border-r border-gray-200 overflow-y-auto py-3">
                  {categoriesData.map((cat) => (
                    <div
                      key={cat.name}
                      onMouseEnter={() => setHoveredCategory(cat.name)}
                      className={`flex items-center justify-between px-4 py-2 cursor-pointer text-sm transition ${hoveredCategory === cat.name ? "bg-gray-100 text-blue-600 font-semibold" : "text-gray-700 hover:bg-gray-50"}`}
                    >
                      <span>{cat.name}</span>
                      <FiChevronRight size={16} />
                    </div>
                  ))}
                </div>
                <div className="flex-1 bg-white p-6 overflow-y-auto">
                  <div className="grid grid-cols-5 gap-6 animate-fadeIn">
                    {getSubcategories(hoveredCategory).map((sub, i) => (
                      <div key={i} className="flex flex-col items-center text-center hover:scale-[1.03] transition">
                        <img src={sub.img} alt={sub.title} className="w-16 h-16 object-contain mb-2 border rounded-lg p-1" />
                        <span className="text-sm text-gray-700 hover:text-blue-600 font-medium">{sub.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Nav Links */}
            <nav className="flex items-center gap-6 text-sm">
              <Link to="/" className="hover:text-blue-200">Home</Link>
              <Link to="/brandlist" className="hover:text-blue-200">Brand</Link>
              <Link to="/Offer" className="hover:text-blue-200">Offers</Link>
              <Link to="/sellerlist" className="hover:text-blue-200">All Vendors</Link>

              {/* Vendor Zone */}
              <div className="relative">
                <button
                  onClick={() => setVendorZoneOpen(!vendorZoneOpen)}
                  className="inline-flex items-center gap-1 hover:text-blue-200"
                >
                  Vendor Zone
                  <FiChevronDown className={`transition-transform ${vendorZoneOpen ? "rotate-180" : ""}`} />
                </button>
                {vendorZoneOpen && (
                  <div className="absolute top-full left-0 mt-2 bg-white text-gray-700 shadow-lg rounded-md w-48 py-2 z-50">
                    <Link to="/vendor-registration" className="block px-4 py-2 hover:bg-gray-100" onClick={() => setVendorZoneOpen(false)}>Become a Vendor</Link>
                    <Link to="/login" className="block px-4 py-2 hover:bg-gray-100" onClick={() => setVendorZoneOpen(false)}>Vendor Login</Link>
                  </div>
                )}
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50  bg-opacity-50 md:bg-opacity-0" onClick={() => setMenuOpen(false)}>
          <div
            className="absolute top-0 left-0 h-full w-72 bg-white shadow-lg p-4 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-1">
                <img src={logo} alt="Logo" className="h-10" />
                <span className="font-semibold text-gray-900">InitCart</span>
              </div>
              <button onClick={() => setMenuOpen(false)}>
                <FiX className="h-6 w-6 text-gray-600" />
              </button>
            </div>

            {/* Search */}
            <div className="mb-4">
              <div className="flex w-full ring-1 ring-gray-300 rounded-md overflow-hidden">
                <input className="flex-1 px-3 py-2 text-sm outline-none" placeholder="Search for items..." />
                <button className="px-3 bg-blue-600 text-white text-sm">
                  <FiSearch />
                </button>
              </div>
            </div>

            {/* Mobile Links */}
            <nav className="flex flex-col space-y-2">
              <Link to="/" onClick={() => setMenuOpen(false)} className="text-gray-700 hover:text-blue-600">Home</Link>
              <Link to="/brandlist" onClick={() => setMenuOpen(false)} className="text-gray-700 hover:text-blue-600">Brand</Link>
              <Link to="/Offer" onClick={() => setMenuOpen(false)} className="text-gray-700 hover:text-blue-600">Offers</Link>
              <Link to="/sellerlist" onClick={() => setMenuOpen(false)} className="text-gray-700 hover:text-blue-600">All Vendors</Link>

              {/* Vendor Zone in mobile */}
              <div>
                <button
                  onClick={() => setMobileVendorOpen(!mobileVendorOpen)}
                  className="w-full flex justify-between items-center text-gray-700 hover:text-blue-600"
                >
                  <span>Vendor Zone</span>
                  <FiChevronDown className={`transition-transform ${mobileVendorOpen ? "rotate-180" : ""}`} />
                </button>
                {mobileVendorOpen && (
                  <div className="mt-2 ml-4 space-y-1">
                    <Link to="/vendor-registration" onClick={() => setMenuOpen(false)} className="block px-2 py-1 text-sm text-gray-700 hover:text-blue-600">Become a Vendor</Link>
                    <Link to="/login" onClick={() => setMenuOpen(false)} className="block px-2 py-1 text-sm text-gray-700 hover:text-blue-600">Vendor Login</Link>
                  </div>
                )}
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Animation */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-in-out;
        }
      `}</style>
    </header>
  );
}