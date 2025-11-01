import React, { useState } from "react";
import {
  FiUser,
  FiMapPin,
  FiPhone,
  FiMail,
  FiCreditCard,
  FiChevronDown,
  FiTag,
  FiClock,
  FiEdit3,
} from "react-icons/fi";

// --- Initial Data (Unchanged) ---
const initialCart = [
  {
    id: 1,
    name: "Shirt",
    price: 499,
    quantity: 2,
    image:
      "https://images.unsplash.com/photo-1601933471626-0e35c92c9c53?auto=format&fit=crop&w=400&q=80",
  },
];

const addressHistory = [
  {
    id: 1,
    name: "Kaushik Patel",
    email: "kaushik.p@example.com",
    address: "123, Sunrise Apt, SG Road",
    city: "Ahmedabad",
    pincode: "380015",
    phone: "9876543210",
  },
  {
    id: 2,
    name: "Kaushik Patel",
    email: "kaushik.p@example.com",
    address: "305, Silicon Valley, Satellite",
    city: "Gandhinagar",
    pincode: "382007",
    phone: "9988776655",
  },
];

// --- Component: AddressHistoryTab (Reused for Shipping History) ---
const AddressHistoryTab = ({ onSelectAddress, selectedAddressId }) => {
  return (
    <div className="space-y-4">
      {addressHistory.map((address) => (
        <div
          key={address.id}
          className={`p-4 border rounded-lg transition-all duration-200 cursor-pointer ${
            selectedAddressId === address.id
              ? "border-blue-500 bg-blue-50 shadow-md"
              : "border-gray-200 hover:border-blue-300"
          }`}
          // On selection, pass the entire address object
          onClick={() => onSelectAddress(address)}
        >
          <label className="flex items-start justify-between w-full cursor-pointer">
            <div className="flex-grow text-gray-700 text-base">
              <p>
                <strong>Name:</strong> {address.name}
              </p>
              <p>
                <strong>Email:</strong> {address.email}
              </p>
              <p>
                <strong>Add:</strong> {address.address}
              </p>
              <p>
                <strong>City:</strong> {address.city}
              </p>
              <p>
                <strong>Pincode:</strong> {address.pincode}
              </p>
              <p>
                <strong>Phone:</strong> {address.phone}
              </p>
            </div>

            <button
              className="text-blue-600 hover:text-blue-800 transition duration-150 p-1 flex items-center"
              aria-label={`Edit address ${address.id}`}
              onClick={(e) => {
                e.stopPropagation();
                alert(`Editing address ID: ${address.id}`);
              }}
            >
              <FiEdit3 className="ml-1 mt-0.5 text-lg" />
            </button>
          </label>
        </div>
      ))}
    </div>
  );
};

// --- Component: Current Shipping Address Display ---
const ShippingAddressDisplay = ({ address }) => {
  if (!address) {
    return (
      <div className="text-center p-4 bg-red-100 rounded-lg text-red-700">
        No address selected. Please select one from history.
      </div>
    );
  }

  return (
    <div className="mb-6 border border-blue-300 rounded-xl p-5 bg-blue-50 shadow-sm">
      <h3 className="font-bold text-xl text-gray-800 mb-4 flex items-center">
        <FiMapPin className="mr-2 text-blue-600" /> Current Shipping Address
      </h3>
      <div className="space-y-2 text-gray-700 text-base">
        <p>
          <strong>Name:</strong> {address.name}
        </p>
        <p>
          <strong>Phone:</strong> {address.phone}
        </p>
        <p>
          <strong>Address:</strong> {address.address}
        </p>
        <p>
          <strong>City/Pincode:</strong> {address.city}, {address.pincode}
        </p>
      </div>
    </div>
  );
};

// --- Component: New Shipping Address Form ---
const ShippingAddressForm = () => {
  return (
    <div className="space-y-5">
      <h3 className="font-semibold text-lg text-gray-800 mb-4">
        Enter New Shipping Details
      </h3>
      <div className="space-y-5 border border-gray-200 rounded-lg p-5 bg-gray-50">
        {[FiUser, FiPhone, FiMapPin, FiMapPin, FiMapPin].map((Icon, i) => (
          <div className="relative" key={i}>
            <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder={
                [
                  "Full Name",
                  "Phone Number",
                  "Street Address",
                  "City",
                  "Postal Code",
                ][i]
              }
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Main Component Update: CheckoutPage ---
const CheckoutPage = () => {
  const [cart] = useState(initialCart);
  const [showCouponInput, setShowCouponInput] = useState(false);
  const [showLoyaltyInput, setShowLoyaltyInput] = useState(false);
  
  // Tab Group 1: Contact/Billing
  const [activeContactTab, setActiveContactTab] = useState("billing");
  
  // Tab Group 2: Shipping
  const [activeShippingTab, setActiveShippingTab] = useState("current"); 
  
  // State to hold the selected address OBJECT from the history
  const [selectedShippingAddress, setSelectedShippingAddress] = useState(addressHistory[0]);

  // Handler to update the selected shipping address
  const handleSelectAddress = (address) => {
    setSelectedShippingAddress(address);
    // Optionally switch to the 'current' tab after selection
    setActiveShippingTab("history"); 
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="bg-gray-100 min-h-screen py-8 px-4 md:px-8 font-sans">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8">
        {/* LEFT SIDE: Input Forms */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
          
          {/* --- TOP TAB GROUP: BILLING --- */}
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            1. Contact & Billing Information
          </h2>
          <div className="flex border-b border-gray-200 mb-6">
            <button
              className={`flex-1 py-4 text-lg font-semibold ${
                activeContactTab === "billing"
                  ? "text-blue-600 border-b-4 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => setActiveContactTab("billing")}
            >
              Billing Details
            </button>
            <button
              className={`flex-1 py-4 text-lg font-semibold flex items-center justify-center ${
                activeContactTab === "history"
                  ? "text-blue-600 border-b-4 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => setActiveContactTab("history")}
            >
              <FiClock className="mr-2" /> Billing History
            </button>
          </div>

          <div>
            {activeContactTab === "billing" ? (
              <>
                {/* Coupon Section (Unchanged) */}
                <div className="mb-4 border border-blue-200 bg-blue-50 p-4 rounded-lg">
                  <button
                    className="flex items-center justify-between w-full text-blue-700 font-medium text-lg"
                    onClick={() => setShowCouponInput(!showCouponInput)}
                  >
                    Have a coupon? Click here to enter your code
                    <FiChevronDown
                      className={`transform transition-transform ${
                        showCouponInput ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {showCouponInput && (
                    <div className="mt-4 flex flex-col sm:flex-row gap-3">
                      <div className="relative flex-grow">
                        <FiTag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Enter Coupon Code"
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-5 rounded-lg shadow">
                        Apply Coupon
                      </button>
                    </div>
                  )}
                </div>

                {/* Loyalty Section (Unchanged) */}
                <div className="mb-6 border border-green-200 bg-green-50 p-4 rounded-lg">
                  <button
                    className="flex items-center justify-between w-full text-green-700 font-medium text-lg"
                    onClick={() => setShowLoyaltyInput(!showLoyaltyInput)}
                  >
                    Use Loyalty Points
                    <FiChevronDown
                      className={`transform transition-transform ${
                        showLoyaltyInput ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {showLoyaltyInput && (
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-gray-700">
                        You have <strong>100</strong> loyalty points
                      </span>
                      <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-5 rounded-lg shadow">
                        Use Points
                      </button>
                    </div>
                  )}
                </div>

                {/* Billing Form (Cleaned up to be just billing) */}
                <div className="space-y-5">
                    <h3 className="font-semibold text-lg text-gray-800 mb-2 border-t pt-4">
                        Enter Billing Address
                    </h3>
                  {[FiUser, FiMail, FiPhone, FiMapPin, FiMapPin].map(
                    (Icon, i) => (
                      <div className="relative" key={i}>
                        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder={
                            [
                              "Full Name",
                              "Email Address",
                              "Mobile Number",
                              "Address Line 1",
                              "Address Line 2 (Optional)",
                            ][i]
                          }
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    )
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="relative">
                      <FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="City"
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div className="relative">
                      <FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="State / Province"
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  
                  <div className="relative">
                    <FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <select className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 appearance-none">
                      <option>Country</option>
                      <option>United States</option>
                      <option>Canada</option>
                      <option>United Kingdom</option>
                      <option>India</option>
                    </select>
                    <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>

                  <textarea
                    placeholder="Additional Notes (e.g., delivery instructions)"
                    rows="4"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 resize-y"
                  ></textarea>
                </div>
              </>
            ) : (
              // Billing History Tab (Show the generic Address History, as requested)
              <AddressHistoryTab
                // Note: The selectedShippingAddress is not used here, only the list is shown
                onSelectAddress={() => alert("Simulating selection of Billing Address")}
                selectedAddressId={null} // No highlight for this tab, as it's not setting shipping
              />
            )}
          </div>
          
          <div className="border-t pt-8 mt-8">
            
            {/* --- BOTTOM TAB GROUP: SHIPPING --- */}
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              2. Shipping Address
            </h2>
            <div className="flex border-b border-gray-200 mb-6">
              <button
                className={`flex-1 py-4 text-lg font-semibold ${
                  activeShippingTab === "current"
                    ? "text-blue-600 border-b-4 border-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveShippingTab("current")}
              >
                Enter New Address
              </button>
              <button
                className={`flex-1 py-4 text-lg font-semibold flex items-center justify-center ${
                  activeShippingTab === "history"
                    ? "text-blue-600 border-b-4 border-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setActiveShippingTab("history")}
              >
                <FiClock className="mr-2" /> Shipping History
              </button>
            </div>
            
            {/* Shipping Tab Content */}
            {activeShippingTab === "current" ? (
              <ShippingAddressForm />
            ) : (
              // Shipping History Tab
              <>
                {/* Show the currently selected address from history */}
                <ShippingAddressDisplay address={selectedShippingAddress} /> 
                
                {/* Show the list of history addresses to choose from */}
                <AddressHistoryTab
                  onSelectAddress={handleSelectAddress}
                  selectedAddressId={selectedShippingAddress ? selectedShippingAddress.id : null}
                />
              </>
            )}
          </div>
        </div>

        {/* RIGHT SIDE - Summary (Unchanged) */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 h-fit sticky top-16">
          <h2 className="text-xl font-bold border-b pb-3 mb-6 text-gray-900 text-center lg:text-left">
            Your Order
          </h2>

          <div className="space-y-4 mb-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 py-3 border-b border-gray-200 last:border-b-0"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg shadow-sm"
                />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800 text-lg">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Quantity: {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-gray-900 text-lg">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-3 py-4 border-t border-gray-200">
            <div className="flex justify-between text-gray-700 text-lg">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-700 text-lg">
              <span>Shipping</span>
              <span>₹50.00</span>
            </div>
            <div className="flex justify-between font-bold text-xl text-gray-900 border-t pt-4 mt-4">
              <span>Total</span>
              <span>₹{(subtotal + 50).toFixed(2)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md flex items-center justify-center gap-2 transition">
              <FiCreditCard className="text-xl" /> Pay Online
            </button>
            <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-6 py-3 rounded-lg shadow-md flex items-center justify-center gap-2 transition">
              <FiCreditCard className="text-xl" /> Cash on Delivery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;