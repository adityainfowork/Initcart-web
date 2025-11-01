import React, { useState } from "react";

export default function VendorRegistration() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    sellerImage: "",
    email: "",
    password: "",
    confirmPassword: "",
    shopName: "",
    shopAddress: "",
    shopLogo: "",
    shopBanner: "",
    pincode: "",
    gstNo: "",
    vatNo: "",
    domain: "",
    acceptTerms: false,
    businessType: "",
    vendorSubType: "",
    city: "",
    state: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="flex justify-center items-center py-3 bg-gray-100 px-4">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 shadow-lg rounded-xl overflow-hidden">
        {/* Left Side */}
        <div className="bg-blue-50 flex flex-col justify-center items-center text-center p-8">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3597/3597075.png"
            alt="Vendor Illustration"
            className="w-56 h-56 object-contain mb-6"
          />
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Vendor Registration
          </h2>
          <p className="text-gray-600">
            Create your own store. Already have a store?{" "}
            <a href="#" className="text-blue-600 font-medium hover:underline">
              Login
            </a>
          </p>
        </div>

        {/* Right Side Form */}
        <div className="bg-white p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Business Type Section */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-3">
                Business Type
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Main Business Type */}
                <div>
                  <label className="block text-gray-600 mb-1">
                    Select Business Type
                  </label>
                  <select
                    name="businessType"
                    value={formData.businessType}
                    onChange={(e) => {
                      handleChange(e);
                      setFormData({
                        ...formData,
                        businessType: e.target.value,
                        vendorSubType: "",
                      });
                    }}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Type</option>
                    <option value="Product Vendor">Product Vendor</option>
                    <option value="Service Vendor">Service Vendor</option>
                  </select>
                </div>

                {/* Conditional Dropdown */}
                {formData.businessType === "Product Vendor" && (
                  <div>
                    <label className="block text-gray-600 mb-1">
                      Product Vendor Type
                    </label>
                    <select
                      name="vendorSubType"
                      value={formData.vendorSubType}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Type</option>
                      <option value="Retailer">Retailer</option>
                      <option value="Wholesale">Wholesale</option>
                    </select>
                  </div>
                )}

                {formData.businessType === "Service Vendor" && (
                  <div>
                    <label className="block text-gray-600 mb-1">
                      Service Vendor Type
                    </label>
                    <select
                      name="vendorSubType"
                      value={formData.vendorSubType}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Service</option>
                      <option value="Salon">Salon</option>
                      <option value="Gym">Gym</option>
                      <option value="Real Estate">Real Estate</option>
                      <option value="Travel Agency">Travel Agency</option>
                      <option value="Finance">Finance</option>
                      <option value="Tech Industry">Tech Industry</option>
                      <option value="Hospitallity">Hospitallity</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Education">Education</option>
                      <option value="Professional">Professional</option>
                      <option value="Work Place">Work Place</option>
                    </select>
                  </div>
                )}
              </div>
            </div>

            {/* Seller Information */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-3">
                Seller Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-600 mb-1">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    className="input-field"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    className="input-field"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">Phone</label>
                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    className="input-field"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">Pan Card</label>
                  <input
                    type="file"
                    name="Pan Card"
                    className="input-field"
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Account Information */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-3">
                Account Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-600 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="input-field"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="input-field"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    className="input-field"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Shop Information */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-3">
                Shop Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-600 mb-1">Shop Name</label>
                  <input
                    type="text"
                    name="shopName"
                    placeholder="Shop Name"
                    className="input-field"
                    value={formData.shopName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">
                    Shop Address
                  </label>
                  <input
                    type="text"
                    name="shopAddress"
                    placeholder="Shop Address"
                    className="input-field"
                    value={formData.shopAddress}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">License</label>
                  <input
                    type="file"
                    name="License"
                    className="input-field"
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">
                    GST Certificate
                  </label>
                  <input
                    type="file"
                    name="GST Certificate"
                    className="input-field"
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">Pincode</label>
                  <input
                    type="text"
                    name="pincode"
                    placeholder="Pincode"
                    className="input-field"
                    value={formData.pincode}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">GST No</label>
                  <input
                    type="text"
                    name="gstNo"
                    placeholder="GST No"
                    className="input-field"
                    value={formData.gstNo}
                    onChange={handleChange}
                  />
                </div>

                {/* ✅ Added City and State Fields */}
                <div>
                  <label className="block text-gray-600 mb-1">City</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    className="input-field"
                    value={formData.city}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">State</label>
                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    className="input-field"
                    value={formData.state}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleChange}
              />
              <label className="text-gray-600">
                I accept the terms and conditions
              </label>
            </div>

            {/* Submit */}
            <div className="text-center">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow-md"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
