"use client";
import Image from "next/image";

import { useEffect, useRef, useState } from "react";

import { motion, useScroll, useTransform } from "framer-motion";

const ProductImage = ({
  className,
  alt,
}: {
  className: string;
  alt: string;
}) => (
  <div
    className={`bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden ${className}`}
  >
    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center gap-3">
      <div className="flex gap-2">
        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
        <div className="w-3 h-3 bg-green-400 rounded-full"></div>
      </div>
      <div className="text-sm text-gray-600 font-medium">
        FocusFlow Dashboard
      </div>
    </div>

    <div className="p-6 bg-gradient-to-br from-purple-50 to-indigo-50">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900">
            Welcome back, Sarah!
          </h3>
          <p className="text-gray-600">You're crushing your goals 🔥</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-purple-600">89%</div>
          <div className="text-sm text-gray-500">Weekly Progress</div>
        </div>
      </div>

      {/* Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Exercise</span>
            <span className="text-green-600">✓</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full"
              style={{ width: "100%" }}
            ></div>
          </div>
          <div className="text-xs text-gray-500 mt-1">5/5 days completed</div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Reading</span>
            <span className="text-blue-600">📖</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full"
              style={{ width: "75%" }}
            ></div>
          </div>
          <div className="text-xs text-gray-500 mt-1">3/4 books this month</div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Meditation
            </span>
            <span className="text-purple-600">🧘</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-purple-500 h-2 rounded-full"
              style={{ width: "60%" }}
            ></div>
          </div>
          <div className="text-xs text-gray-500 mt-1">12/20 sessions</div>
        </div>
      </div>

      {/* Recent Achievements */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <h4 className="font-semibold text-gray-900 mb-3">
          Recent Achievements 🏆
        </h4>
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
              <span className="text-yellow-600 text-sm">🔥</span>
            </div>
            <div>
              <div className="text-sm font-medium">7-day streak!</div>
              <div className="text-xs text-gray-500">
                Completed all daily goals
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 text-sm">⭐</span>
            </div>
            <div>
              <div className="text-sm font-medium">Consistency Master</div>
              <div className="text-xs text-gray-500">
                30 days of progress tracking
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const ProductShowcase = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const translateY = useTransform(scrollYProgress, [0, 1], [150, -150]);

  const [animatedNumber, setAnimatedNumber] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedNumber((prev) => (prev + 1) % 100);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: "📊", text: "Visual progress tracking" },
    { icon: "🎯", text: "Smart goal setting" },
    { icon: "🏆", text: "Achievement celebrations" },
    { icon: "📈", text: "Performance analytics" },
  ];

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-b from-[#ffffff] to-[#d2dcff] py-24 overflow-x-clip relative"
    >
      <div className="absolute top-40 left-40 w-4 h-4 bg-purple-400 rounded-full animate-bounce opacity-60"></div>
      <div className="absolute top-40 right-20 size-4 bg-indigo-400 rounded-full animate-ping opacity-60"></div>

      <div className="container mx-auto px-4">
        <div className="max-w-[540px] mx-auto">
          <div className="group">
            <div className="flex justify-center">
              <div className="text-sm inline-flex border border-[#222]/10 px-4 py-2 rounded-full tracking-tight bg-white/50 backdrop-blur-sm hover:bg-white/70 transition-all cursor-pointer group-hover:scale-105">
                <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent font-medium">
                  ✨ See it in action
                </span>
              </div>
            </div>
          </div>
          <h2 className="text-center text-3xl md:text-[54px] md:leading-[60px] font-bold tracking-tighter bg-gradient-to-b from-black to-[#001e80] text-transparent bg-clip-text mt-5">
            Your goals, beautifully organized
          </h2>
          <p className="text-center text-[22px] leading-[30px] tracking-tight text-[#010d3e] mt-5">
            Effortlessly turn your ideas into a fully functional responsive SaaS
            website in just minutes with this template.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 hover:bg-white/80 transition-all group cursor-pointer"
              >
                <span className="group-hover:scale-125 transition-transform">
                  {feature.icon}
                </span>
                <span className="text-sm font-medium text-gray-700">
                  {feature.text}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative mt-16 ">
          <div className="group">
            <Image
              src={"/assets/product-image.png"}
              alt="Products"
              width={1000}
              height={800}
              className="mt-10 transform group-hover:scale-105 transition-all duration-500 relative z-10 size-full"
            ></Image>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-2xl blur-3xl opacity-20 group-hover:opacity-100 transition-opacity mt-10"></div>
          </div>
          <motion.img
            src={"/assets/pyramid.png"}
            height={262}
            width={262}
            alt="Pyramid"
            className="hidden md:block absolute -right-36 -top-32 hover:rotate-12 transition-transform duration-500"
            style={{
              translateY,
            }}
          ></motion.img>
          <motion.img
            src={"/assets/tube.png"}
            alt="Tube"
            height={248}
            width={248}
            className="hidden md:block absolute bottom-24 -left-36 hover:scale-110 transition-transform duration-500"
            style={{
              translateY,
            }}
          ></motion.img>

          <div className="hidden lg:block absolute top-10 -left-20 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl animate-pulse z-20">
            <div className="text-2xl font-bold text-purple-600">
              {animatedNumber}%
            </div>
            <div className="text-sm text-gray-600">Goal Progress</div>
          </div>

          <div className="hidden lg:block absolute bottom-20 -right-20 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl z-20">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Live Activity</span>
            </div>
            <div className="text-xs text-gray-600">
              Sarah just completed
              <br />
              her morning workout! 💪
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
