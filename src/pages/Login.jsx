import React from "react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-sm border border-gray-200 p-10">
        {/* Top Icon and Title */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-full bg-blue-700 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold mt-4 text-gray-800">Sign In</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Side: Email + Password */}
          <div>
            <div className="mb-5">
              <label className="block text-gray-700 font-medium mb-1">
                Email / Phone <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter email or phone"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-800"
              />
            </div>

            <div className="mb-3">
              <label className="block text-gray-700 font-medium mb-1">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Enter password"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-800"
                />
                <span className="absolute right-3 top-2.5 text-gray-500 cursor-pointer">
                  👁️
                </span>
              </div>
            </div>

            {/* Remember + Forgot Password */}
            <div className="flex items-center justify-between text-sm mb-5">
              <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                Remember me
              </label>
              <a href="#" className="text-blue-600 hover:underline">
                Forgot password?
              </a>
            </div>

            <button className="w-full bg-blue-700 text-white py-2.5 rounded-md hover:bg-blue-800 transition font-medium">
              Sign In
            </button>
          </div>

          {/* Right Side: Social Login */}
          <div className="flex flex-col justify-center border-l border-gray-200 pl-6">
            <p className="text-center text-gray-500 mb-5">Or Sign in with</p>
            <button className="flex items-center justify-center gap-3 border border-gray-300 rounded-md py-2.5 mb-3 hover:bg-gray-50 transition">
              <FcGoogle className="text-xl" />
              <span className="text-gray-800 font-medium">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 border border-gray-300 rounded-md py-2.5 hover:bg-gray-50 transition">
              <FaFacebookF className="text-blue-600 text-lg" />
              <span className="text-gray-800 font-medium">Facebook</span>
            </button>
            <p className="text-center text-sm text-gray-500 mt-6">
              Enjoy New experience{" "}
              <a href="#" className="text-blue-600 hover:underline">
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
