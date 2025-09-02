"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

const PlayIcon = ({ className }: { className: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);

export const Hero = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });

  const translateY = useTransform(scrollYProgress, [0, 1], [150, -150]);

  useMotionValueEvent(scrollYProgress, "change", (latestValue) =>
    console.log(latestValue)
  );

  const [typedText, setTypedText] = useState("");
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const words = ["Focus", "Progress", "Success", "Goals"];

  useEffect(() => {
    const currentWord = words[currentWordIndex];
    let currentIndex = 0;

    const typeInterval = setInterval(() => {
      if (currentIndex <= currentWord.length) {
        setTypedText(currentWord.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }, 2000);
      }
    }, 150);

    return () => clearInterval(typeInterval);
  }, [currentWordIndex]);
  return (
    <>
      <section
        ref={heroRef}
        className="bg-white pt-8 pb-20 md:pt-5 md:pb-10 bg-[radial-gradient(ellipse_200%_100%_at_bottom_left,#183ec2,#eaeefe_100%)] overflow-x-clip relative"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-1000"></div>
          <div className="absolute top-40 right-20 w-1 h-1 bg-indigo-400 rounded-full animate-ping delay-2000"></div>
          <div className="absolute bottom-40 left-20 w-3 h-3 bg-purple-300 rounded-full animate-pulse delay-3000"></div>
        </div>
        <div className="container">
          <div className="md:flex items-center">
            <div className="md:w-[478px]">
              <div className="group">
                <div className="text-sm inline-flex border border-[#222]/10 px-4 py-2 rounded-full tracking-tight bg-white/50 backdrop-blur-sm hover:bg-white/70 transition-all cursor-pointer group-hover:scale-105">
                  <span className="tag">✨ Version 2.0 is here</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mt-6 leading-tight">
                <span className="bg-gradient-to-b from-black to-[#001e80] text-transparent bg-clip-text">
                  Transform
                  <br />
                  Your{" "}
                </span>
                <span className="bg-gradient-to-r from-purple-600 to-indigo-600 text-transparent bg-clip-text">
                  {typedText}
                  <span className="animate-pulse">|</span>
                </span>
                <br />
                <span className="bg-gradient-to-b from-black to-[#001e80] text-transparent bg-clip-text text-nowrap">
                  Into Achievement
                </span>
              </h1>
              <p className="text-xl text-[#010d3e] tracking-tight mt-6 leading-relaxed">
                Stop letting goals slip away. FocusFlow turns your ambitions
                into achievements with
                <span className="font-semibold text-purple-700">
                  {" "}
                  intelligent tracking
                </span>
                ,
                <span className="font-semibold text-indigo-700">
                  {" "}
                  motivational insights
                </span>
                , and
                <span className="font-semibold text-purple-700">
                  {" "}
                  celebration moments
                </span>{" "}
                that keep you moving forward.
              </p>
              <div className="flex items-center gap-4 mt-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500">⭐⭐⭐⭐⭐</span>
                  <span className="font-medium">4.9/5</span>
                </div>
                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                <span>Join 12,000+ goal achievers</span>
              </div>

              {/* Enhanced CTA buttons */}
              <div className="flex gap-4 items-center mt-8">
                <button className="group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold inline-flex justify-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <span className="relative">Start Free Today</span>
                </button>

                <button className="group flex items-center gap-2 text-gray-700 hover:text-gray-900 bg-white px-4 py-1 rounded-lg transition-colors">
                  <div className="w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all group-hover:scale-110 border-4">
                    <PlayIcon className="size-5 text-purple-600 ml-1" />
                  </div>
                  <div className="text-left -space-y-1">
                    <div className="font-medium">Watch Demo</div>
                    <div className="text-sm text-gray-500">2 min overview</div>
                  </div>
                </button>
              </div>

              {/* Trust indicators */}
              <div className="flex items-center gap-6 mt-8 text-xs text-white">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">🔒</span>
                  </div>
                  <span>100% privacy protected</span>
                </div>
              </div>
            </div>
            <div className="mt-20 md:mt-0 md:h-[648px] md:flex-1 relative">
              <motion.img
                src={"/assets/cog.png"}
                alt="Cog"
                className="md:absolute md:h-full md:w-auto md:max-w-none md:-left-6 lg:left-0"
                animate={{
                  translateY: [-30, 30],
                }}
                transition={{
                  repeat: Infinity,
                  repeatType: "mirror",
                  duration: 3,
                  ease: "easeInOut",
                }}
              ></motion.img>
              <motion.img
                src={"/assets/cylinder.png"}
                width={220}
                height={220}
                alt="Cylinder"
                className="hidden md:block -top-8 -left-32 md:absolute"
                style={{ translateY: translateY }}
              ></motion.img>
              <motion.img
                src={"/assets/noodle.png"}
                width={220}
                alt="Noodle"
                className="hidden lg:block absolute top-[524px] left-[448px] rotate-[30deg]"
                style={{
                  rotate: 30,
                  translateY: translateY,
                }}
              ></motion.img>
              <div className="hidden md:block absolute top-20 right-10 bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-lg animate-bounce">
                <div className="text-sm font-medium text-gray-700">
                  Goal Completed! 🎉
                </div>
                <div className="text-xs text-gray-500">+50 Focus Points</div>
              </div>

              <div className="hidden md:block absolute bottom-32 right-20 bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-lg animate-pulse">
                <div className="text-sm font-medium text-gray-700">
                  7-day streak! 🔥
                </div>
                <div className="text-xs text-gray-500">You're on fire!</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
