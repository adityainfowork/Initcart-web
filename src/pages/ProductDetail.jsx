import React, { useState, useMemo } from "react";
import RelatedProductSlider from "./RelatedProducts";

export default function ProductDetailPage() {
  // Sample product data (replace with props or API call)
  const product = useMemo(
    () => ({
      id: 101,
      brand: "Atomica",
      title: "Atomica UltraGrip Running Shoes",
      subtitle: "Lightweight • Breathable • All-terrain",
      rating: 4.6,
      reviewsCount: 342,
      price: 129.99,
      originalPrice: 179.99,
      currency: "$",
      stock: 12,
      variants: {
        colors: [
          { id: "black", name: "Black", hex: "#111827" },
          { id: "blue", name: "blue", hex: "#4f46e5" },
          { id: "sage", name: "Sage", hex: "#9ca3af" },
        ],
        sizes: ["M", "L", "XL", "XXL"],
      },
      bullets: [
        "Ships within 24 hours",
        "30-day returns • 2-year warranty",
        "Free standard shipping on orders over $50",
      ],
      images: [
        "https://6valley.6amtech.com/storage/app/public/product/2024-09-23-66f0e004b9c96.webp",
        "https://6valley.6amtech.com/storage/app/public/product/2024-09-23-66f0e004b9c96.webp",
        "https://6valley.6amtech.com/storage/app/public/product/2024-09-23-66f0e004b9c96.webp",
        "https://6valley.6amtech.com/storage/app/public/product/2024-09-23-66f0e004b9c96.webp",
      ],
      description:
        "Atomica UltraGrip provides a responsive ride with superior traction across wet and dry surfaces. Engineered mesh upper keeps your feet cool and supportive foam cushions each step.",
      specifications: {
        "Upper Material": "Engineered knit mesh",
        "Outsole": "Rubber with multi-surface lugs",
        "Weight": "275 g (size 9)",
        "Warranty": "2 years",
      },
    }),
    []
  );

  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [selectedColor, setSelectedColor] = useState(
    product.variants.colors[0].id
  );
  const [selectedSize, setSelectedSize] = useState(product.variants.sizes[0]);
  const [tab, setTab] = useState("description");
  const [pincode, setPincode] = useState("");
  const [pincodeResult, setPincodeResult] = useState(null);

  function changeQty(delta) {
    setQty((q) => Math.max(1, Math.min(10, q + delta)));
  }

  function applyPincode() {
    if (!/^[0-9]{3,6}$/.test(pincode)) {
      setPincodeResult({ ok: false, message: "Enter a valid pincode" });
      return;
    }
    const days = Math.floor(Math.random() * 5) + 2; // 2-6 days
    const est = new Date();
    est.setDate(est.getDate() + days);
    setPincodeResult({
      ok: true,
      eta: est.toDateString(),
      cost: days > 4 ? 3.99 : 0,
    });
  }

  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const products = [
    {
      id: 1,
      title: "Office 2021 Professional Plus",
      price: "$150.00",
      img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-10-19-671395f8acd5b.webp",
      link: "https://6valley.6amtech.com/product/office-2021-professional-plus-D6peBy",
    },
    {
      id: 2,
      title: "125 Childrens AudioBooks",
      price: "$50.00",
      img: "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-10-19-671395da3dd94.webp",
      link: "https://6valley.6amtech.com/product/125-childrens-audiobooks-OtVP5f",
    },


  ];

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="text-sm text-slate-500 mb-4" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2">
          <li className="hover:underline cursor-pointer">Home</li>
          <li>›</li>
          <li className="hover:underline cursor-pointer">Sportswear</li>
          <li>›</li>
          <li className="text-slate-700">Running Shoes</li>
        </ol>
      </nav>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left Gallery */}
        <div className="col-span-12 lg:col-span-5">
          <div className="bg-white rounded-lg overflow-hidden">
            {/* Product Image Section */}
            <div className="relative">
              <img
                src={product.images[activeImage]}
                alt={`${product.title} image ${activeImage + 1}`}
                className="w-full h-[400px] md:h-[480px] object-contain bg-gray-50 transition-transform duration-300 hover:scale-105 cursor-zoom-in"
              />
            </div>

            {/* Thumbnails */}
            <div className="px-3 py-3">
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((src, idx) => (
                  <button
                    key={src}
                    onClick={() => setActiveImage(idx)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border ${idx === activeImage
                      ? "border-sky-500 ring-2 ring-sky-400"
                      : "border-slate-200"
                      }`}
                  >
                    <img src={src} alt={`thumb-${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Coupon Section (Horizontal) */}
            <div className="mx-3 mb-4 mt-2  border border-gray-400 rounded-md overflow-hidden bg-white shadow-sm">
              {/* Left Side */}

              <div className="flex">

                {/* Middle Number */}
                <div className="flex-1 flex items-center justify-center px-4 py-2">
                  <span className="text-2xl font-bold text-gray-800 tracking-widest">
                    00125
                  </span>
                </div>

                {/* Right Side (Triangle Copy Part) */}
                <div className="relative group w-28 flex items-center justify-center text-white font-semibold text-sm cursor-pointer transition-all duration-300">
                  {/* Button Background */}
                  <div className="absolute inset-0 bg-blue-600 group-hover:bg-gray-100 transition-colors duration-300"></div>

                  {/* Triangle Shape */}
                  <div className="absolute left-[-15px] top-0 bottom-0 my-auto w-0 h-0 border-y-[26px] border-y-transparent border-r-[15px] border-r-blue-600 group-hover:border-r-gray-100 duration-300 transition-all"></div>

                  {/* Text */}
                  <span className="relative z-10 group-hover:text-blue-600 transition-colors duration-300">
                    Copy
                  </span>
                </div>

              </div>

              <div className="bg-gray-100 text-center px-3 py-2 border-r border-gray-400 flex items-center justify-center w-full">
                <span className="text-sm font-semibold text-gray-700 leading-tight">
                  On 1000 Rs Value
                </span>
              </div>
            </div>
          </div>


        </div>

        {/* Center Content */}
        <div className="col-span-12 lg:col-span-4">
          <header className="mb-3">
            <h1 className="text-xl md:text-2xl font-semibold text-slate-900">
              {product.title}
            </h1>
            <p className="text-sm text-slate-500 mt-1">{product.subtitle}</p>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-yellow-500">⭐ {product.rating}</span>
                <a
                  href="#reviews"
                  className="text-slate-500 hover:underline"
                >
                  {product.reviewsCount} reviews
                </a>
              </div>
              <span className="ml-auto text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded">
                In stock
              </span>
            </div>
          </header>

          <section className="bg-white rounded-lg p-4 shadow-sm mb-3">
            {/* Price */}
            <div className="flex items-end gap-4">
              <div>
                <div className="text-2xl font-bold">
                  {product.currency}
                  {product.price.toFixed(2)}
                </div>
                <div className="text-sm text-slate-500 line-through">
                  {product.currency}
                  {product.originalPrice.toFixed(2)}
                </div>
              </div>
              <span className="ml-auto px-2 py-1 bg-red-50 text-red-600 rounded text-sm">
                {discountPercent}% off
              </span>
            </div>

            {/* Colors & Sizes */}
            <div className="mt-4">
              <div className="flex flex-wrap gap-6">
                {/* Colors */}
                <div>
                  <div className="text-xs text-slate-500">Color</div>
                  <div className="flex gap-2 mt-1">
                    {product.variants.colors.map((c) => (
                      <button
                        key={c.id}
                        className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === c.id
                          ? "border-sky-500"
                          : "border-slate-200"
                          }`}
                        style={{ backgroundColor: c.hex }}
                        onClick={() => setSelectedColor(c.id)}
                      ></button>
                    ))}
                  </div>
                </div>

                {/* Sizes */}
                <div>
                  <div className="text-xs text-slate-500">Size</div>
                  <div className="flex gap-2 mt-1">
                    {product.variants.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`px-3 py-1 rounded-md text-sm border transition ${selectedSize === s
                          ? "bg-blue-600 text-white border-sky-600"
                          : "bg-white text-slate-700 border-slate-300 hover:border-sky-400"
                          }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bullets */}
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {product.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-0.5">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Wishlist & Reviews */}
            <div className="mt-4 flex items-center gap-3">
              <button className="inline-flex items-center gap-2 px-3 py-2 rounded-md border text-sm hover:bg-slate-50">
                ❤️ Wishlist
              </button>
              <a
                href="#reviews"
                className="text-sm text-slate-500 hover:underline"
              >
                See reviews
              </a>
            </div>
          </section>

          {/* Mobile sticky buy strip */}
          <div className="lg:hidden fixed bottom-4 left-4 right-4 z-40">
            <div className="bg-white shadow-lg rounded-lg p-3 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">
                  {product.currency}
                  {product.price.toFixed(2)}
                </div>
                <div className="text-xs text-slate-500">
                  Free returns • Free shipping
                </div>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md">
                Add
              </button>
            </div>
          </div>

          <aside className="col-span-12 lg:col-span-3">
            <div className="sticky top-20 space-y-3">
              <div className="bg-white rounded-lg p-4 shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold">
                      {product.currency}
                      {product.price.toFixed(2)}
                    </div>
                    <div className="text-sm text-slate-500 line-through">
                      {product.currency}
                      {product.originalPrice.toFixed(2)}
                    </div>
                  </div>
                  <div className="text-sm text-slate-600">{discountPercent}% off</div>
                </div>

                {/* Quantity & Cart */}
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex items-center border rounded">
                    <button onClick={() => changeQty(-1)} className="px-3 py-2">
                      -
                    </button>
                    <div className="px-4">{qty}</div>
                    <button onClick={() => changeQty(1)} className="px-3 py-2">
                      +
                    </button>
                  </div>
                  <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md">
                    Add to Cart
                  </button>
                </div>

                <button className="w-full mt-3 px-4 py-2 border rounded-md">
                  Buy Now
                </button>

                {/* Pincode Checker */}
                <div className="mt-4">
                  <label className="text-xs text-slate-500">Enter pincode</label>
                  <div className="flex gap-2 mt-2">
                    <input
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="e.g. 560034"
                      className="flex-1 border rounded px-3 py-2 text-sm focus:outline-none"
                    />
                    <button
                      onClick={applyPincode}
                      className="px-3 py-2 bg-slate-100 rounded"
                    >
                      Check
                    </button>
                  </div>
                  {pincodeResult && (
                    <div
                      className={`mt-2 text-sm ${pincodeResult.ok ? "text-green-600" : "text-red-600"
                        }`}
                    >
                      {pincodeResult.ok
                        ? `Estimated: ${pincodeResult.eta} • Shipping $${pincodeResult.cost}`
                        : pincodeResult.message}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </aside>

        </div>

        <aside className="col-span-12 lg:col-span-3 space-y-6">
          {/* Shipping Details */}
          <div className="bg-white rounded shadow overflow-hidden">
            {[
              {
                img: "https://6valley.6amtech.com/public/assets/front-end/img/delivery_info.png",
                text: "Fast Delivery all across the country",
              },
              {
                img: "https://6valley.6amtech.com/public/assets/front-end/img/safe_payment.png",
                text: "Safe Payment",
              },
              {
                img: "https://6valley.6amtech.com/public/assets/front-end/img/return_policy.png",
                text: "7 Days Return Policy",
              },
              {
                img: "https://6valley.6amtech.com/public/assets/front-end/img/authentic_product.png",
                text: "100% Authentic Products",
              },
            ].map((item, index) => (
              <div
                key={index}
                className={`px-3 py-3 flex items-center ${index < 3 ? "border-b" : ""
                  }`}
              >
                <img src={item.img} alt="" className="w-5 h-5 mr-2" />
                <span className="text-sm">{item.text}</span>
              </div>
            ))}
          </div>

          {/* Store Info */}
          <div className="bg-white rounded shadow p-3 space-y-3">
            <a
              href="#"
              className="flex items-center space-x-3"
            >
              <img
                src="https://6valley.6amtech.com/storage/app/public/shop/2024-09-19-66ebe16c61ecc.webp"
                alt="Book Store"
                className="w-14 h-14 rounded-full"
              />
              <h2 className="text-sm font-semibold">Book Store</h2>
            </a>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col items-center justify-center border rounded h-20">
                <img
                  src="https://6valley.6amtech.com/public/assets/front-end/img/rating.svg"
                  alt="Reviews"
                  className="mb-1"
                />
                <span className="text-xs text-center">
                  <strong>2</strong> Reviews
                </span>
              </div>
              <div className="flex flex-col items-center justify-center border rounded h-20">
                <img
                  src="https://6valley.6amtech.com/public/assets/front-end/img/products.svg"
                  alt="Products"
                  className="mb-1"
                />
                <span className="text-xs text-center">
                  <strong>19</strong> Products
                </span>
              </div>
            </div>

            <a
              href="https://6valley.6amtech.com/customer/auth/login"
              className="w-full inline-flex items-center justify-center space-x-2 bg-blue-600 text-white py-2 rounded"
            >
              <img
                src="https://6valley.6amtech.com/public/assets/front-end/img/chat-16-filled-icon.png"
                alt="Chat"
              />
              <span className="text-sm hidden sm:inline-block">Chat with vendor</span>
            </a>
          </div>

          {/* More from Store */}
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-bold">More from the store</h2>
            <a
              href="https://6valley.6amtech.com/shopView/mart-morning-QAauOq"
              className="text-blue-600 text-sm font-bold flex items-center"
            >
              View all <i className="ml-1 czi-arrow-right"></i>
            </a>
          </div>

          {/* Products */}
          <div className="space-y-2">
            {products.map((product) => (
              <a
                key={product.id}
                href={product.link}
                className="flex bg-white rounded shadow overflow-hidden cursor-pointer border border-gray-300"
              >
                <div className="flex items-center justify-center ">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="w-32 h-32 object-cover"
                  />
                </div>
                <div className="p-3 flex flex-col justify-center flex-1">
                  <h3 className="text-sm font-semibold">{product.title}</h3>
                  <span className="text-sm font-semibold text-gray-800 mt-1">
                    {product.price}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </aside>
        {/* Right Buy Box */}

      </div>

      {/* Tabs */}
      <div className="mt-8">
        <div className="bg-white rounded-lg shadow-sm">
          <div className="flex overflow-x-auto border-b">
            {["description", "specs", "reviews", "qa", "shipping"].map(
              (t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-4 py-3 whitespace-nowrap text-sm font-medium transition ${tab === t
                    ? "border-b-2 border-sky-600 text-sky-600"
                    : "text-slate-600 hover:text-sky-600"
                    }`}
                >
                  {t === "description"
                    ? "Description"
                    : t === "specs"
                      ? "Specifications"
                      : t === "reviews"
                        ? "Reviews"
                        : t === "qa"
                          ? "Q&A"
                          : "Shipping & Returns"}
                </button>
              )
            )}
          </div>

          <div className="p-4">
            {tab === "description" && (
              <div className="text-slate-700 text-sm">
                <p>{product.description}</p>
              </div>
            )}

            {tab === "specs" && (
              <div>
                <table className="w-full text-sm">
                  <tbody>
                    {Object.entries(product.specifications).map(([k, v]) => (
                      <tr key={k} className="border-b">
                        <td className="py-2 w-1/3 text-slate-600">{k}</td>
                        <td className="py-2">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === "reviews" && (
              <div id="reviews" className="space-y-3 text-sm">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="border rounded p-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200"></div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <div>
                            <div className="font-medium">User {i}</div>
                            <div className="text-xs text-yellow-500">
                              ⭐⭐⭐⭐⭐
                            </div>
                          </div>
                          <div className="text-xs text-slate-400">
                            Sep 10, 2025
                          </div>
                        </div>
                        <p className="mt-2">
                          Very comfy, used them for half marathon training —
                          held up great.
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "qa" && (
              <div className="text-sm">
                <textarea
                  className="w-full border rounded p-2 text-sm mb-2"
                  placeholder="Ask a question about this product"
                />
                <div className="flex justify-end">
                  <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm">
                    Ask Seller
                  </button>
                </div>
              </div>
            )}

            {tab === "shipping" && (
              <div className="text-sm text-slate-700">
                <h3 className="font-semibold">Shipping</h3>
                <p className="mt-2">
                  Standard delivery: 3–6 business days. Expedited available at
                  checkout.
                </p>
                <h3 className="font-semibold mt-4">Returns</h3>
                <p className="mt-2">
                  Free returns within 30 days. Item must be in original
                  condition.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      <RelatedProductSlider />
    </div>

  );
}
