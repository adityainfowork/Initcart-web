import React, { useState } from "react";
import {
  FiTrash2,
  FiShoppingCart,
  FiArrowLeft,
  FiPlus,
  FiMinus,
  FiTruck,
  FiShield,
  FiRefreshCcw,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const initialCart = [
  {
    id: 1,
    name: "iPhone 16",
    color: "Black",
    size: "256GB",
    price: 499,
    discount: 50,
    tax: 25,
    quantity: 2,
    image:
      "https://6valley.6amtech.com/storage/app/public/product/thumbnail/2024-09-22-66f0027e72108.webp",
  },
];

const CartPage = () => {
  const [cart, setCart] = useState(initialCart);
  const FREE_DELIVERY_THRESHOLD = 1000;

  const handleQuantityChange = (id, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const handleRemove = (id) => setCart((prev) => prev.filter((item) => item.id !== id));
  const handleClearCart = () => setCart([]);

  const subtotal = cart.reduce(
    (acc, item) =>
      acc + (item.price - item.discount + item.tax) * item.quantity,
    0
  );

  return (
    <div className="bg-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center p-6 border-b border-gray-200 gap-3">
          <h2 className="text-2xl font-semibold">Your Cart</h2>
          <div className="text-sm text-gray-600">
            Free delivery on orders above{" "}
            <span className="font-semibold text-green-600">
              ₹{FREE_DELIVERY_THRESHOLD}
            </span>
          </div>
        </div>

        {/* Empty Cart */}
        {cart.length === 0 ? (
          <div className="p-6 text-center text-gray-500">Your cart is empty</div>
        ) : (
          <div className="flex flex-col lg:flex-row">
            {/* Table Section */}
            <div className="flex-1 overflow-x-auto">
              <table className="w-full text-left table-auto border-collapse">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="p-4 font-medium text-gray-600">Image</th>
                    <th className="p-4 font-medium text-gray-600">Name</th>
                    <th className="p-4 font-medium text-gray-600">Color</th>
                    <th className="p-4 font-medium text-gray-600">Size</th>
                    <th className="p-4 font-medium text-gray-600">Price</th>
                    <th className="p-4 font-medium text-gray-600">Discount</th>
                    <th className="p-4 font-medium text-gray-600">Tax</th>
                    <th className="p-4 font-medium text-gray-600">Quantity</th>
                    <th className="p-4 font-medium text-gray-600">Subtotal</th>
                    <th className="p-4 font-medium text-gray-600">Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-gray-200 hover:bg-gray-50 transition"
                    >
                      <td className="p-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                      </td>
                      <td className="p-4 font-medium text-gray-800">
                        {item.name}
                      </td>
                      <td className="p-4 text-gray-600">{item.color}</td>
                      <td className="p-4 text-gray-600">{item.size}</td>
                      <td className="p-4 text-gray-800 font-semibold">
                        ₹{item.price}
                      </td>
                      <td className="p-4 text-green-600 font-medium">
                        -₹{item.discount}
                      </td>
                      <td className="p-4 text-blue-600 font-medium">
                        ₹{item.tax}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleQuantityChange(item.id, -1)}
                            className="p-2 border border-gray-300 rounded-md hover:bg-gray-100 transition"
                          >
                            <FiMinus />
                          </button>
                          <span className="w-6 text-center font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleQuantityChange(item.id, 1)}
                            className="p-2 border border-gray-300 rounded-md hover:bg-gray-100 transition"
                          >
                            <FiPlus />
                          </button>
                        </div>
                      </td>
                      <td className="p-4 font-semibold text-gray-800">
                        ₹
                        {(
                          (item.price - item.discount + item.tax) *
                          item.quantity
                        ).toFixed(2)}
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => handleRemove(item.id)}
                          className="p-2 border border-red-400 text-red-500 rounded-md hover:bg-red-50 transition flex items-center justify-center"
                        >
                          <FiTrash2 />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Footer Actions */}
              <div className="flex flex-col md:flex-row justify-between items-center p-6 border-t border-gray-200 gap-4">
                <button
                  onClick={handleClearCart}
                  className="text-red-500 hover:text-red-700 font-semibold flex items-center gap-2 p-2 border border-red-400 rounded-md transition"
                >
                  <FiTrash2 /> Clear Cart
                </button>

                <div className="flex gap-4 flex-col md:flex-row items-center">
                  <span className="text-lg font-semibold">
                    Subtotal: ₹{subtotal.toFixed(2)}
                  </span>
                  <Link
                    to="/checkout"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow flex items-center gap-2 transition"
                  >
                    <FiShoppingCart /> Checkout
                  </Link>

                  <button className="bg-gray-200 hover:bg-gray-300 px-6 py-2 rounded-lg shadow flex items-center gap-2 text-gray-800 transition">
                    <FiArrowLeft /> Continue Shopping
                  </button>
                </div>
              </div>
            </div>

            {/* Side Info Section */}
            <div className="w-full lg:w-64 border-t lg:border-t-0 lg:border-l border-gray-200 p-6 flex flex-col gap-6">

              <div className="flex items-center gap-4 border-b border-gray-200 pb-4">
                <div className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded-full flex-shrink-0">
                  <FiShield className="text-xl" />
                </div>
                <span className="font-medium text-lg text-blue-600">Safe Payment</span>
              </div>

              <div className="flex items-center gap-4 border-b border-gray-200 pb-4">
                <div className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded-full flex-shrink-0">
                  <FiTruck className="text-xl" />
                </div>
                <span className="font-medium text-lg text-blue-600">Fast Delivery</span>
              </div>

              <div className="flex items-center gap-4 ">
                <div className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded-full flex-shrink-0">
                  <FiRefreshCcw className="text-xl" />
                </div>
                <span className="font-medium text-lg text-blue-600">Easy Returns</span>
              </div>
            </div>
          </div>
        )}

        {/* Return Policy Section */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <h3 className="font-semibold text-lg mb-2">Return Policy</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            You can return your product within 7 days of delivery for a full
            refund if the item is unused, in its original packaging, and with
            all accessories included. For defective or damaged items, please
            contact customer service immediately.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
