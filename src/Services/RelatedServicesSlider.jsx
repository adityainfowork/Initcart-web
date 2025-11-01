import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function RelatedServicesSlider({ services }) {
  const sliderSettings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    pauseOnHover: true,
    centerMode: false, // remove partial peeking
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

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
                  background: `linear-gradient(90deg, #facc15 ${
                    (rating % 1) * 100
                  }%, #e5e7eb ${(rating % 1) * 100}%)`,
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
        <span className="text-gray-600 text-xs ml-1">{rating.toFixed(1)}</span>
      </div>
    );
  };

  return (
    <div className="mt-12 max-w-7xl mx-auto">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Related Services
      </h2>
      <Slider {...sliderSettings}>
        {services.map((service, index) => (
          <div key={index} className="px-2">
            <div className="bg-white rounded-xl shadow hover:shadow-lg transition border-t-4 border-blue-500">
              <img
                src={service.image}
                alt={service.name}
                className="w-full h-48 object-cover rounded-t-xl"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 text-base truncate">
                  {service.name}
                </h3>
                <p className="text-sm text-gray-500 mb-1">{service.location}</p>
                <div className="flex items-center justify-between mt-2">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium">
                    Explore
                  </button>
                  {renderStars(service.reviews)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
