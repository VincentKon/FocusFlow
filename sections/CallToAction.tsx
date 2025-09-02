"use client";

import { useState, useEffect, useRef } from "react";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PlayIcon = ({ className }: { className: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);

export const CallToAction = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const translateY = useTransform(scrollYProgress, [0, 1], [150, -150]);

  const [currentGoal, setCurrentGoal] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const goalExamples = [
    "lose 20 pounds",
    "read 12 books",
    "run a marathon",
    "learn Spanish",
    "start a business",
    "meditate daily",
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentGoal((prev) => (prev + 1) % goalExamples.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-gradient-to-b from-white to-[#d2dcff] py-24 overflow-x-clip relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-3 h-3 bg-purple-400 rounded-full animate-bounce opacity-60"></div>
        <div className="absolute top-40 right-20 w-2 h-2 bg-indigo-400 rounded-full animate-ping opacity-60"></div>
        <div className="absolute bottom-20 left-20 w-4 h-4 bg-purple-300 rounded-full animate-pulse opacity-40"></div>
        <div className="absolute bottom-40 right-10 w-1 h-1 bg-indigo-300 rounded-full animate-bounce delay-1000 opacity-60"></div>
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-[740px] mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full px-4 py-2 mb-6 shadow-lg">
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold">
              Limited Time: Free Pro Features for Early Users
            </span>
          </div>

          <h2 className="text-3xl md:text-[54px] md:leading-[60px] font-bold tracking-tighter bg-gradient-to-b from-black to-[#001e80] text-transparent bg-clip-text">
            Ready to{" "}
            <span className="bg-gradient-to-r from-purple-600 to-indigo-600 text-transparent bg-clip-text">
              {goalExamples[currentGoal]}?
            </span>
          </h2>

          <p className="text-[22px] leading-[30px] tracking-tight text-[#010d3e] mt-6 max-w-2xl mx-auto">
            Join thousands who've turned their biggest dreams into accomplished
            realities. Your breakthrough moment starts with a single click.
          </p>

          <div className="flex justify-center gap-8 mt-8 mb-8">
            <div className="text-center">
              <div className="text-xl md:text-2xl font-bold text-purple-600">
                12,847
              </div>
              <div className="text-sm text-gray-600">
                Goals completed this week
              </div>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-xl md:text-2xl font-bold text-indigo-600">
                4.9/5
              </div>
              <div className="text-sm text-gray-600">User satisfaction</div>
            </div>
          </div>

          <motion.img
            src={"/assets/star.png"}
            alt="Star"
            className="absolute -left-[350px] -top-[137px] animate-spin-slow hover:scale-105 hover:rotate-12 transition-transform duration-500"
            width={360}
            // style={{
            //   translateY,
            // }}
          ></motion.img>
          <motion.img
            src={"/assets/spring.png"}
            alt="Spring"
            className="absolute -right-[331px] -top-[19px] hover:animate-bounce hover:scale-105 transition-transform duration-500"
            width={360}
            style={{ translateY }}
          ></motion.img>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-12 justify-center items-center">
          <button className="group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105 overflow-hidden min-w-[220px]">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative flex items-center justify-center gap-2">
              <span>Start Your Journey Free</span>
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform">
                <ArrowRight className="size-4" />
              </div>
            </div>
          </button>

          <button className="group flex items-center gap-3 text-gray-700 hover:text-gray-900 bg-white/60 backdrop-blur-sm border border-gray-200 px-6 py-4 rounded-2xl hover:bg-white/80 hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all group-hover:scale-110">
              <PlayIcon className="size-5 text-white ml-1" />
            </div>
            <div className="text-left">
              <div className="font-semibold">Watch Success Stories</div>
              <div className="text-sm text-gray-500">
                3 min real user journeys
              </div>
            </div>
          </button>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-6 mt-8 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 text-xs">✓</span>
            </div>
            <span>Free forever plan</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 text-xs">🔒</span>
            </div>
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-purple-600 text-xs">⚡</span>
            </div>
            <span>Setup in under 2 minutes</span>
          </div>
        </div>

        {/* Scarcity element */}
        <div className="flex items-center justify-center">
          <div className="mt-4 inline-flex items-center justify-center gap-2 bg-yellow-50 border border-yellow-200 rounded-full px-4 py-2 text-sm text-center">
            <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
            <span className="text-yellow-800 font-medium">
              <strong>247 people</strong> started their goals today
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 15s linear infinite;
        }
      `}</style>
    </section>
  );
};
