import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css"; 
import { 
  FiHeart, 
  FiShare2, 
  FiPhone, 
  FiMail, 
  FiMapPin, 
  FiCheckCircle,
  FiTrello, 
  FiClipboard, 
  FiDollarSign, 
  FiMaximize, 
  FiDroplet, 
  FiLayers, 
  FiCrop, 
  FiSquare,
  FiGrid
} from "react-icons/fi";
import { FaWhatsapp, FaUniversity, FaBus, FaHospital, FaShoppingBag } from "react-icons/fa";

export default function PropertyDetail() {
  const imageSources = [
    "https://placehold.co/600x400/87CEEB/white?text=Office+Interior+1",
    "https://placehold.co/300x200/ADD8E6/white?text=Office+View+2",
    "https://placehold.co/300x200/ADD8E6/white?text=Office+View+3",
    "https://placehold.co/300x200/ADD8E6/white?text=Office+View+4",
    "https://placehold.co/300x200/ADD8E6/white?text=Office+View+5",
    "https://placehold.co/300x200/ADD8E6/white?text=Office+View+6",
  ]; 

  const slides = imageSources.map(src => ({ src }));

  const sellerImage = "https://placehold.co/56x56/D3D3D3/black?text=Seller";

  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const OverviewItem = ({ icon: Icon, title, value }) => (
    <div className="bg-white p-3 rounded-lg shadow-md border border-gray-200 flex items-center space-x-3">
      <div className="pr-3 border-r border-blue-200">
        <Icon className="w-6 h-6 text-blue-600 flex-shrink-0" />
      </div>
      <div>
        <strong className="block text-xs text-gray-500 uppercase leading-none">{title}</strong>
        <span className="text-sm font-semibold text-gray-800">{value}</span>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Title + Price & Action Icons */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
        <h1 className="text-2xl font-bold text-gray-800">Office For Sale</h1>
        <div className="flex items-center space-x-4 mt-2 md:mt-0">
          <p className="text-3xl font-extrabold text-blue-600">₹38,00,000.00</p>
          <FiHeart className="text-gray-400 hover:text-red-500 cursor-pointer w-6 h-6 transition" />
          <FiShare2 className="text-gray-400 hover:text-blue-500 cursor-pointer w-6 h-6 transition" />
        </div>
      </div>

      {/* Location */}
      <div className="flex items-center text-sm text-gray-500 mb-6 border-b pb-4">
        <FiMapPin className="w-4 h-4 mr-1 text-blue-500" />
        <p>1st Floor 11 Status Plaza, Above Domino’s Pizza, Mujmahuda, Vadodara</p>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left: Images + Details (Col-span 2) */}
        <div className="lg:col-span-2">
          {/* Image Gallery */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
            <div className="relative col-span-2 row-span-2">
              <img
                className="rounded-lg shadow-md cursor-pointer hover:opacity-90 w-full h-96 object-cover transition duration-300"
                src={imageSources[0]}
                alt="Property Main View"
                onClick={() => {
                  setPhotoIndex(0);
                  setIsOpen(true);
                }}
              />
              <button 
                onClick={() => setIsOpen(true)}
                className="absolute bottom-4 right-4 bg-blue-600 text-white font-medium py-2 px-4 rounded-full hover:bg-blue-700 transition duration-300 flex items-center justify-center text-sm shadow-lg"
              >
                <FiGrid className="w-4 h-4 mr-2" /> View All Photos ({imageSources.length})
              </button>
            </div>

            {imageSources.slice(1, 6).map((src, idx) => (
              <img
                key={idx + 1}
                className="rounded-lg shadow-md cursor-pointer hover:opacity-90 w-full h-40 object-cover transition duration-300"
                src={src}
                alt={`Property ${idx + 1}`}
                onClick={() => {
                  setPhotoIndex(idx + 1);
                  setIsOpen(true);
                }}
              />
            ))}
          </div>

          <Lightbox
            open={isOpen}
            close={() => setIsOpen(false)}
            slides={slides}
            index={photoIndex}
            on={{ view: ({ index }) => setPhotoIndex(index) }}
          />

          {/* All other sections on the left (Description, Overview, Details, Amenities, Location, Nearby) */}
          <section className="mb-8 p-6 bg-gray-50 rounded-lg shadow-inner">
            <h2 className="text-xl font-bold mb-4 border-b pb-2 text-gray-700">Description</h2>
            <p className="text-gray-700 leading-relaxed">
              With one cabin & 4-10 person working station. Fully furnished with
              2 AC. Small pantry in office, common toilet block. Reception area
              with receptionist & waiting area. Security at Ground floor. Parking
              area for self & guests.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4 border-b pb-2 text-gray-700">Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <OverviewItem icon={FiTrello} title="Type" value="Commercial" />
              <OverviewItem icon={FiClipboard} title="Property" value="Office" />
              <OverviewItem icon={FiDollarSign} title="Transaction" value="For Sale" />
              <OverviewItem icon={FiMaximize} title="Balconies" value="1" />
              <OverviewItem icon={FiDroplet} title="Bathrooms" value="1" />
              <OverviewItem icon={FiCrop} title="Carpet Area" value="280 SqFt" />
              <OverviewItem icon={FiSquare} title="Total Area" value="1500 SqFt" />
              <OverviewItem icon={FiLayers} title="Floor" value="1st" />
            </div>
          </section>
          
          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4 border-b pb-2 text-gray-700">Property Details</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-700">
              <div className="bg-white p-3 rounded shadow-sm"><strong className="block text-xs text-gray-500 uppercase">Price</strong>₹38,00,000</div>
              <div className="bg-white p-3 rounded shadow-sm"><strong className="block text-xs text-gray-500 uppercase">Furnishing</strong>Fully Furnished</div>
              <div className="bg-white p-3 rounded shadow-sm"><strong className="block text-xs text-gray-500 uppercase">Total Floors</strong>5</div>
              <div className="bg-white p-3 rounded shadow-sm"><strong className="block text-xs text-gray-500 uppercase">Facing</strong>East</div>
              <div className="bg-white p-3 rounded shadow-sm"><strong className="block text-xs text-gray-500 uppercase">Negotiable</strong>No</div>
              <div className="bg-white p-3 rounded shadow-sm"><strong className="block text-xs text-gray-500 uppercase">Maint. Charges</strong>₹500</div>
            </div>
          </section>
          
          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4 border-b pb-2 text-gray-700">Amenities And Features</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-700">
                <ul className="space-y-2">
                    <li className="flex items-center"><FiCheckCircle className="text-green-500 mr-2 flex-shrink-0" /> Reserved Parking</li>
                    <li className="flex items-center"><FiCheckCircle className="text-green-500 mr-2 flex-shrink-0" /> Power Backup</li>
                    <li className="flex items-center"><FiCheckCircle className="text-green-500 mr-2 flex-shrink-0" /> Lift</li>
                </ul>
                <ul className="space-y-2">
                    <li className="flex items-center"><FiCheckCircle className="text-green-500 mr-2 flex-shrink-0" /> Security / Guard</li>
                    <li className="flex items-center"><FiCheckCircle className="text-green-500 mr-2 flex-shrink-0" /> CCTV</li>
                    <li className="flex items-center"><FiCheckCircle className="text-green-500 mr-2 flex-shrink-0" /> Water Supply (24x7)</li>
                </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4 border-b pb-2 text-gray-700">Location Details</h2>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                <p className="p-3 bg-white rounded shadow-sm"><strong>City:</strong> Akshar Chowk</p>
                <p className="p-3 bg-white rounded shadow-sm"><strong>Pin code:</strong> 390020</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4 border-b pb-2 text-gray-700">What's Nearby?</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm text-gray-700">
                <div className="flex flex-col items-center text-center p-3 bg-white rounded-lg shadow-md">
                    <FaUniversity className="text-blue-500 w-6 h-6 mb-2" />
                    <p className="font-semibold">Colleges/Universities</p>
                    <p className="text-xs text-gray-500">2 KM</p>
                </div>
                <div className="flex flex-col items-center text-center p-3 bg-white rounded-lg shadow-md">
                    <FaBus className="text-blue-500 w-6 h-6 mb-2" />
                    <p className="font-semibold">Public Transport</p>
                    <p className="text-xs text-gray-500">500 M</p>
                </div>
                <div className="flex flex-col items-center text-center p-3 bg-white rounded-lg shadow-md">
                    <FaHospital className="text-blue-500 w-6 h-6 mb-2" />
                    <p className="font-semibold">Hospitals</p>
                    <p className="text-xs text-gray-500">1.5 KM</p>
                </div>
                <div className="flex flex-col items-center text-center p-3 bg-white rounded-lg shadow-md">
                    <FaShoppingBag className="text-blue-500 w-6 h-6 mb-2" />
                    <p className="font-semibold">Malls/Shops</p>
                    <p className="text-xs text-gray-500">Immediate</p>
                </div>
            </div>
          </section>
        </div>

        {/* Right Column (Col-span 1) - STICKY CONTAINER */}
        <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-20                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            bn space-y-8">
                {/* Contact Seller Details */}
                <div className="h-fit bg-white shadow-lg rounded-lg p-6 border border-gray-100">
                    <h2 className="text-xl font-bold mb-4 text-gray-700">Contact Seller</h2>
                    <div className="flex items-center mb-4">
                    <img
                        src={sellerImage}
                        alt="Seller"
                        className="rounded-full w-16 h-16 object-cover flex-shrink-0 border-2 border-blue-500 p-0.5"
                    />
                    <div className="ml-4">
                        <p className="font-bold text-lg text-gray-900">Mitesh Nirmal</p>
                        <p className="text-sm text-gray-600 flex items-center gap-2 mt-1">
                        <FiPhone className="w-4 h-4 text-blue-500"/> +91 9106816612
                        </p>
                        <p className="text-sm text-gray-600 flex items-center gap-2">
                        <FiMail className="w-4 h-4 text-blue-500"/> miteshnirmal@gmail.com
                        </p>
                    </div>
                    </div>

                    <div className="space-y-3 mt-4">
                        <a 
                            href="tel:+919106816612"
                            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-150 flex items-center justify-center gap-2 font-medium"
                        >
                            <FiPhone /> Call Now
                        </a>
                        <a
                            href="https://wa.me/919106816612" // Replace with actual number
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full border border-green-500 text-green-600 py-2 rounded-md hover:bg-green-50 flex items-center justify-center gap-2 transition duration-150 font-medium"
                        >
                            <FaWhatsapp className="w-5 h-5"/> WhatsApp
                        </a>
                    </div>
                </div>
                
                {/* Inquiry Form */}
                <div className="h-fit bg-white shadow-lg rounded-lg p-6 border border-gray-100">
                    <h2 className="text-xl font-bold mb-4 text-gray-700">Inquire Now</h2>
                    <form className="space-y-4">
                    <input
                        type="text"
                        placeholder="Your Name*"
                        required
                        className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                    <input
                        type="text"
                        placeholder="Phone Number*"
                        required
                        className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                    <input
                        type="email"
                        placeholder="Email (Optional)"
                        className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                    <textarea
                        placeholder="I am interested in this property. Please contact me."
                        rows="3"
                        className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:ring-blue-500 focus:border-blue-500 transition"
                    ></textarea>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition duration-150 font-bold tracking-wide"
                    >
                        Send Inquiry
                    </button>
                    </form>
                </div>

                {/* Why Choose Us? section */}
                <div className="h-fit bg-white shadow-lg rounded-lg p-6 border border-gray-100">
                    <h3 className="text-xl font-bold mb-4 text-gray-700 border-b pb-2">Why Choose Us?</h3>
                    <ul className="text-sm text-gray-700 space-y-3">
                        <li className="flex items-center"><FiCheckCircle className="text-green-500 mr-3 w-5 h-5 flex-shrink-0" /> **Verified Properties**</li>
                        <li className="flex items-center"><FiCheckCircle className="text-green-500 mr-3 w-5 h-5 flex-shrink-0" /> **Genuine Buyers**</li>
                        <li className="flex items-center"><FiCheckCircle className="text-green-500 mr-3 w-5 h-5 flex-shrink-0" /> **Hassle-free Experience**</li>
                        <li className="flex items-center"><FiCheckCircle className="text-green-500 mr-3 w-5 h-5 flex-shrink-0" /> **Secure Transactions**</li>
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}