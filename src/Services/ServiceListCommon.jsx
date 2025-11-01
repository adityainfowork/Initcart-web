import React from "react";
import RelatedServicesSlider from "./RelatedServicesSlider";

const navigateToServiceDetail = () => {
  // All clicks redirect to /servicedeatil
  window.location.href = "/servicedetail";
};

export default function ServiceList() {
  const services = [
    {
      id: 1,
      name: "Raaha Spa & Hammam",
      location: "Bopal",
      image:
        "https://images.unsplash.com/photo-1601933471626-0e35c92c9c53?auto=format&fit=crop&w=800&q=60",
      reviews: 4.6,
    },
    {
      id: 2,
      name: "Ode Spa - DoubleTree by Hilton",
      location: "Ambli Road, Bopal",
      image:
        "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=60",
      reviews: 4.3,
    },
    {
      id: 3,
      name: "Meghavi Wellness Spa",
      location: "Thaltej",
      image:
        "https://images.unsplash.com/photo-1600431521340-491eca880813?auto=format&fit=crop&w=800&q=60",
      reviews: 5.0,
    },
    {
      id: 4,
      name: "Heaven Touch Spa",
      location: "Satellite",
      image:
        "https://images.unsplash.com/photo-1618213837799-811c5b1c3f3e?auto=format&fit=crop&w=800&q=60",
      reviews: 3.8,
    },
  ];

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasPartial = rating % 1 !== 0;

    return (
      <div className="flex items-center space-x-0.5">
        {[...Array(5)].map((_, i) => {
          if (i < fullStars) {
            return <span key={i} className="text-yellow-400 text-sm">★</span>;
          } else if (i === fullStars && hasPartial) {
            return (
              <span
                key={i}
                className="text-yellow-400 text-sm relative"
                style={{
                  background: `linear-gradient(90deg, #facc15 ${(rating % 1) * 100}%, #e5e7eb ${(rating % 1) * 100}%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                ★
              </span>
            );
          } else {
            return <span key={i} className="text-gray-300 text-sm">★</span>;
          }
        })}
        {rating === 5.0 ? (
          <span className="ml-1 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 font-semibold text-xs">
            5.0
          </span>
        ) : (
          <span className="text-gray-600 text-xs ml-1">{rating.toFixed(1)}</span>
        )}
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-b from-gray-50 to-blue-50 min-h-screen px-4 py-10 md:px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
        {/* Filter Sidebar */}
        <div className="md:col-span-1 bg-white rounded-2xl shadow-lg p-5 border border-blue-100
                         md:sticky md:top-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
            Filters
          </h2>

          {/* Category Filter */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-700 mb-2">Category</h4>
            <input
              type="text"
              placeholder="Search Category"
              className="w-full mb-3 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus:ring-1 focus:ring-blue-500 outline-none"
            />
            <div className="space-y-2">
              {["Spa", "Salon", "Massage", "Therapy"].map((cat) => (
                <label key={cat} className="flex items-center space-x-2 text-sm text-gray-600">
                  <input type="checkbox" className="accent-blue-600" />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Location Filter */}
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Location</h4>
            <input
              type="text"
              placeholder="Search Location"
              className="w-full mb-3 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus:ring-1 focus:ring-blue-500 outline-none"
            />
            <div className="space-y-2">
              {["Bopal", "Thaltej", "Satellite", "Ambli"].map((city) => (
                <label key={city} className="flex items-center space-x-2 text-sm text-gray-600">
                  <input type="checkbox" className="accent-blue-600" />
                  <span>{city}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Service Cards */}
        <div className="md:col-span-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 border-t-4 border-blue-500 overflow-hidden cursor-pointer"
              onClick={navigateToServiceDetail} // card click
            >
              <img
                src={service.image}
                alt={service.name}
                className="w-full h-44 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 text-base truncate">
                  {service.name}
                </h3>
                <p className="text-sm text-gray-500 mb-1">{service.location}</p>

                <div className="flex items-center justify-between mt-2">
                  <button
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium shadow-sm cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigateToServiceDetail();
                    }}
                  >
                    Explore
                  </button>
                  {renderStars(service.reviews)}
                </div>
              </div>
            </div>

          ))}
        </div>
      </div>

      {/* Related Slider */}
      <RelatedServicesSlider services={services} />
    </div>
  );
}
