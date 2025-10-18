"use client";
import Image from "next/image"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#232B4B] to-[#232B4B]">
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-8 md:px-16 py-16 md:py-24">
        {/* Left Content */}
        <div className="flex flex-col justify-center space-y-8">
          <div>
            <h1 className="text-5xl md:text-6xl font-serif text-white leading-tight mb-6">
              Macarons
              <br />
              <span className="text-[#A3911C]">&amp; Delights</span>
            </h1>
            <p className="text-[#c9b8a8] text-lg leading-relaxed max-w-md">
              Exquisite desserts at an affordable price, gluten free and with a minimum of sugar.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-4 pt-4">
            <button className="px-8 py-3 bg-[#A3911C] text-white font-medium text-sm hover:bg-[#9d8367] transition-colors border border-[#a89070]">
              SHOP NOW
            </button>
            <button className="px-8 py-3 bg-transparent text-[#A3911C] font-medium text-sm hover:bg-[#3d2645] transition-colors border border-[#A3911C]">
              LEARN MORE
            </button>
          </div>
        </div>

        {/* Right Content - Product Showcase */}
        <div className="relative flex items-center justify-center">
          {/* Decorative floral elements */}
          <div className="absolute inset-0 opacity-20">
            <svg viewBox="0 0 400 400" className="w-full h-full">
              <path
                d="M200 50 Q250 100 250 150 Q250 200 200 250 Q150 200 150 150 Q150 100 200 50"
                stroke="#A3911C"
                strokeWidth="1"
                fill="none"
              />
              <path
                d="M200 50 Q150 100 150 150 Q150 200 200 250 Q250 200 250 150 Q250 100 200 50"
                stroke="#A3911C"
                strokeWidth="1"
                fill="none"
              />
            </svg>
          </div>

          {/* Product Frame */}
          <div className="relative z-10 border-2 border-[#6b5a6f] p-8 bg-[#3d2645] bg-opacity-50 backdrop-blur-sm">
            <div className="relative w-64 h-80">
              
            </div>
          </div>
        </div>
      </div>

      {/* Decorative bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#A3911C] to-transparent opacity-30"></div>
    </div>
  )
}
