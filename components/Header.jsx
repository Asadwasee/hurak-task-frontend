import React from "react";
import { ShoppingCart } from 'lucide-react';

export default function Header({ categories }) {
  return (
    <header className="bg-white shadow ">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Left Side */}
        <div className="flex items-center gap-6">
          {/* Logo */}
          <div className="text-2xl font-semibold text-sky-700">Hurak</div>

          {/* Navbar */}
          <nav className="relative">
            <ul className="flex items-center gap-5 text-gray-700 font-medium text-[15px]">
              {/* Courses with Dropdown */}
              <li className="relative group">
                <button className="py-2 px-3 hover:text-sky-700 transition">Courses</button>

                {/* Dropdown */}
                <div className="absolute left-0 top-full mt-2 hidden group-hover:block z-20">
                  <div className="w-64 bg-white shadow-md border border-gray-200 rounded-sm">
                    <ul className="py-2">
                      {categories.map((c, i) => (
                        <li
                          key={i}
                          className="flex justify-between items-center px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        >
                          <span>{c}</span>
                          <span className="text-gray-400 text-sm">{">"}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>

              <li>
                <a className="py-2 px-3 hover:text-sky-700 transition cursor-pointer">Licences</a>
              </li>
              <li>
                <a className="py-2 px-3 hover:text-sky-700 transition cursor-pointer">Locations</a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Search Input */}
          <input
            type="text"
            placeholder="Search for categories, courses or training providers"
            className="w-87 py-2 px-4 rounded-full border border-gray-300 text-sm focus:outline-none focus:ring-1 focus:ring-sky-400 placeholder-gray-400"
          />

          {/* Buttons and basket */}
          <div className="flex items-center gap-3 list-none">
            <li>
                <a className="py-2 hover:text-sky-700 transition cursor-pointer">Blog</a>
              </li>
            <li>
                <a className="py-2 hover:text-sky-700 transition cursor-pointer">TestPrep</a>
              </li>

            {/* Basket Icon */}
            <button className="p-2 hover:bg-gray-50">
              <ShoppingCart size={20} />
            </button>
            <button className="text-sm px-4 py-1.5 text-white bg-red-600 rounded hover:bg-red-700 transition">
              Sign Up
            </button>
            <button className="text-sm px-4 py-1.5 bg-cyan-700 border-cyan-700 text-white rounded hover:bg-gray-100 transition">
              Log In
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
