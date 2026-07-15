import React, { useState } from "react";
import logo from "../assets/logo.png";
import { ChevronDown } from "lucide-react";

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[#040407] border-b border-gray-800">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <a href="/" className="shrink-0">
          <img
            src={logo}
            alt="Tcongs Logo"
            className="h-16 w-auto object-contain"
          />
        </a>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-lg font-medium">

          <a
            href="/"
            className="text-gray-400 hover:text-white transition"
          >
            Home
          </a>

          <a
            href="/company"
            className="text-gray-400 hover:text-white transition"
          >
            Company
          </a>

          {/* Dropdown */}
          <div className="relative">

            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-1 text-gray-400 hover:text-white transition"
            >
              Solutions
              <ChevronDown
                size={16}
                className={`transition ${
                  showDropdown ? "rotate-180" : ""
                }`}
              />
            </button>

            {showDropdown && (
              <div className="absolute left-0 top-12 w-64 rounded-xl bg-white py-2 shadow-xl">

                {[
                  "Web Development",
                  "App Development",
                  "UI/UX Design",
                  "Cloud Solutions",
                  "Digital Marketing",
                ].map((item) => (
                  <a
                    key={item}
                    href="/"
                    className="block px-5 py-3 text-gray-700 hover:bg-gray-100"
                  >
                    {item}
                  </a>
                ))}

              </div>
            )}

          </div>

          <a
            href="/connect"
            className="text-gray-400 hover:text-white transition"
          >
            Connect
          </a>

        </nav>

        {/* Right Side */}
        <div className="hidden lg:flex items-center gap-4">

          <a
            href="/meeting"
            className="text-gray-400 text-lg hover:text-white transition"
          >
            Schedule Meeting
          </a>

          <button className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-600 active:scale-95">
            Book a Free Call
          </button>

        </div>

      </div>
    </header>
  );
};

export default Navbar;