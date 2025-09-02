"use client";
import { useState } from "react";
import Image from "next/image";
import { MenuIcon, ArrowRight } from "lucide-react";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 backdrop-blur-sm z-20 border-b border-white/10">
      {/* Top Banner with enhanced animation */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
        <div className="flex justify-center items-center py-3 text-sm gap-3 relative">
          <div className="hidden md:flex items-center gap-2 opacity-90">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <p>🚀 FocusFlow Beta is live!</p>
          </div>
          <div className="inline-flex gap-1 items-center font-medium group cursor-pointer">
            <p className="group-hover:scale-105 transition-transform">
              Track your goals. Stay motivated. Achieve more.
            </p>
            <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform"></ArrowRight>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="py-5 backdrop-blur-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Enhanced Logo */}
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="relative">
                <Image
                  src={"/assets/logosaas.png"}
                  height={40}
                  width={40}
                  className="group-hover:scale-110 transition-transform"
                  alt="Logo"
                ></Image>
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-indigo-400 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity blur-sm"></div>
              </div>
              <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent hidden lg:block">
                FocusFlow
              </span>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <MenuIcon className="size-6 text-gray-700" />
            </button>

            {/* Desktop Nav with enhanced interactions */}
            <nav className="hidden md:flex gap-8 text-gray-600 items-center">
              {["About", "Features", "Customers", "Updates", "Help"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="relative hover:text-gray-900 transition-colors group py-2"
                  >
                    {item}
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-indigo-600 group-hover:w-full transition-all duration-300"></div>
                  </a>
                )
              )}
              <button className="relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-medium inline-flex justify-center items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="relative">Get for Free</span>
                <ArrowRight className="size-4 relative group-hover:translate-x-1 transition-transform" />
              </button>
            </nav>
          </div>

          {/* Mobile Menu Dropdown */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 py-4 border-t border-gray-200 animate-in slide-in-from-top-2 duration-200">
              <nav className="flex flex-col gap-4">
                {["About", "Features", "Customers", "Updates", "Help"].map(
                  (item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      className="text-gray-600 hover:text-gray-900 transition-colors px-2 py-1"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item}
                    </a>
                  )
                )}
                <button className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-medium shadow-lg mt-2 hover:shadow-xl transition-all">
                  Get for Free
                </button>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
