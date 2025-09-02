"use client";

import avatar1 from "@/assets/avatar-1.png";
import avatar2 from "@/assets/avatar-2.png";
import avatar3 from "@/assets/avatar-3.png";
import avatar4 from "@/assets/avatar-4.png";
import avatar5 from "@/assets/avatar-5.png";
import avatar6 from "@/assets/avatar-6.png";
import avatar7 from "@/assets/avatar-7.png";
import avatar8 from "@/assets/avatar-8.png";
import avatar9 from "@/assets/avatar-9.png";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";

import React, { useState, useEffect } from "react";

const avatars = [
  "/assets/avatar-1.png",
  "/assets/avatar-2.png",
  "/assets/avatar-3.png",
  "/assets/avatar-4.png",
  "/assets/avatar-5.png",
  "/assets/avatar-6.png",
  "/assets/avatar-7.png",
  "/assets/avatar-8.png",
  "/assets/avatar-9.png",
];

const testimonials = [
  {
    text: "FocusFlow turned my scattered New Year's resolutions into actual achievements. I've lost 20 lbs and finished 3 books this quarter thanks to their streak tracking!",
    name: "Sarah Chen",
    username: "@sarahfitjourney",
    role: "Fitness Enthusiast",
    achievement: "🏃‍♀️ 90-day streak",
    rating: 5,
    avatar: avatars[0],
  },
  {
    text: "As a startup founder, staying focused is crucial. FocusFlow helps me track both business milestones and personal goals. The visual progress is incredibly motivating.",
    name: "Marcus Rodriguez",
    username: "@marcusbuildsstuff",
    role: "Startup Founder",
    achievement: "🚀 12 goals completed",
    rating: 5,
    avatar: avatars[1],
  },
  {
    text: "I've tried every productivity app out there. FocusFlow is different - it actually celebrates your wins and makes you want to keep going. My meditation habit is finally sticking!",
    name: "Emma Thompson",
    username: "@emmamindful",
    role: "Wellness Coach",
    achievement: "🧘‍♀️ 45-day meditation streak",
    rating: 5,
    avatar: avatars[2],
  },
  {
    text: "Our remote team uses FocusFlow to stay aligned on quarterly objectives. The team challenges feature has brought us closer together while crushing our targets.",
    name: "David Kim",
    username: "@davidleadsteams",
    role: "Team Lead",
    achievement: "👥 Team goal champion",
    rating: 5,
    avatar: avatars[3],
  },
  {
    text: "I was skeptical about another 'productivity app' but FocusFlow's approach to celebrating small wins has completely changed my relationship with goal-setting.",
    name: "Alex Rivera",
    username: "@alexcreates",
    role: "Creative Director",
    achievement: "🎨 Creative consistency",
    rating: 5,
    avatar: avatars[4],
  },
  {
    text: "The insight reports are game-changing. I can see exactly when I'm most productive and plan my big goals around those patterns. Smart and powerful.",
    name: "Jordan Park",
    username: "@jordananalytics",
    role: "Data Scientist",
    achievement: "📊 Analytics master",
    rating: 5,
    avatar: avatars[5],
  },
  {
    text: "FocusFlow helped me prepare for my marathon AND finish my master's degree simultaneously. The goal prioritization features are brilliant.",
    name: "Taylor Swift",
    username: "@tayloruns",
    role: "Graduate Student",
    achievement: "🏃‍♀️ Multi-goal achiever",
    rating: 5,
    avatar: avatars[6],
  },
  {
    text: "Finally, an app that understands that motivation isn't constant. The adaptive reminders and gentle nudges keep me on track without being annoying.",
    name: "Morgan Davis",
    username: "@morganselfcare",
    role: "Mental Health Advocate",
    achievement: "💚 Consistency champion",
    rating: 5,
    avatar: avatars[7],
  },
  {
    text: "We implemented FocusFlow company-wide for our OKRs. The transparency and progress visibility has improved team accountability by 300%. Seriously impressive.",
    name: "Casey Johnson",
    username: "@caseyleadership",
    role: "VP of Operations",
    achievement: "🏢 Enterprise leader",
    rating: 5,
    avatar: avatars[8],
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

const TestimonialsColumn = (props: {
  testimonials: typeof testimonials;
  className?: string;
  direction: string;
  duration?: number;
}) => (
  <div className={`${props.className}`}>
    <motion.div
      animate={{
        translateY: props.direction === "up" ? "-33.33%" : "33.33%",
      }}
      transition={{
        repeat: Infinity,
        ease: "linear",
        repeatType: "loop",
        duration: props.duration || 15,
      }}
      style={{ willChange: "transform" }}
      className="flex flex-col gap-6 pb-6"
    >
      <div
        className={`flex flex-col gap-6 ${
          props.direction === "up" ? "animate-scroll-up" : "animate-scroll-down"
        }`}
      >
        {[...new Array(2)].fill(0).map((_, index) => (
          <React.Fragment key={index}>
            {props.testimonials.map((testimonial, index) => (
              <div
                key={`${testimonial.name}-${index}`}
                className="relative bg-white p-6 border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group hover:scale-105 max-w-sm w-full"
              >
                {/* Rating stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-sm">
                      ⭐
                    </span>
                  ))}
                </div>

                {/* Testimonial text */}
                <div className="text-gray-700 leading-relaxed mb-6 relative">
                  <span className="text-purple-400 text-4xl absolute -top-2 -left-2 opacity-30">
                    "
                  </span>
                  <p className="relative z-10">{testimonial.text}</p>
                </div>

                {/* User info */}
                <div className="flex items-center gap-3">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={40}
                    height={40}
                    className="rounded-full flex-shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-500 text-xs">
                      {testimonial.role}
                    </div>
                    <div className="text-purple-600 text-xs font-medium">
                      {testimonial.username}
                    </div>
                  </div>
                </div>

                {/* Achievement badge */}
                <div className="mt-4 inline-flex items-center gap-2 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-full px-3 py-1">
                  <span className="text-xs font-medium text-purple-700">
                    {testimonial.achievement}
                  </span>
                </div>

                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 to-indigo-400/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            ))}
          </React.Fragment>
        ))}
        {props.testimonials.map((testimonial, index) => (
          <div
            key={`${testimonial.name}-${index}`}
            className="relative bg-white p-6 border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group hover:scale-105 max-w-sm w-full"
          >
            {/* Rating stars */}
            <div className="flex gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-sm">
                  ⭐
                </span>
              ))}
            </div>

            {/* Testimonial text */}
            <div className="text-gray-700 leading-relaxed mb-6 relative">
              <span className="text-purple-400 text-4xl absolute -top-2 -left-2 opacity-30">
                "
              </span>
              <p className="relative z-10">{testimonial.text}</p>
            </div>

            {/* User info */}
            <div className="flex items-center gap-3">
              <Image
                src={testimonial.avatar}
                alt={testimonial.name}
                width={40}
                height={40}
                className="rounded-full flex-shrink-0"
              />

              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900 text-sm">
                  {testimonial.name}
                </div>
                <div className="text-gray-500 text-xs">{testimonial.role}</div>
                <div className="text-purple-600 text-xs font-medium">
                  {testimonial.username}
                </div>
              </div>
            </div>

            {/* Achievement badge */}
            <div className="mt-4 inline-flex items-center gap-2 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-full px-3 py-1">
              <span className="text-xs font-medium text-purple-700">
                {testimonial.achievement}
              </span>
            </div>

            {/* Hover glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 to-indigo-400/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </div>
        ))}
      </div>
    </motion.div>
  </div>
);

export const Testimonials = () => {
  const [highlightIndex, setHighlightIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHighlightIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_800px_600px_at_50%_100px,rgba(120,119,198,0.05),transparent)] max-w-[738px] overflow-hidden"></div>

      <div className="container mx-auto px-4 text-center relative">
        {/* Header */}
        <div className="inline-flex items-center justify-center gap-2 bg-white/80 backdrop-blur-sm border border-purple-200 rounded-full px-4 py-2 mb-6">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-sm">
                ⭐
              </span>
            ))}
          </div>
          <span className="text-sm font-semibold text-gray-700">
            4.9/5 from 2,000+ reviews
          </span>
        </div>

        <h2 className="text-3xl md:text-[54px] md:leading-[60px] font-bold tracking-tighter bg-gradient-to-b from-black to-[#001e80] text-transparent bg-clip-text">
          Real Stories, Real Results
        </h2>
        <p className="text-[22px] leading-[30px] tracking-tight text-[#010d3e] mt-5 max-w-2xl mx-auto">
          Discover how FocusFlow has transformed the way thousands of people
          achieve their most important goals and build lasting habits.
        </p>

        {/* Stats bar */}
        <div className="flex justify-center gap-8 mt-8 mb-12">
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">89%</div>
            <div className="text-sm text-gray-600">Complete their goals</div>
          </div>
          <div className="w-px h-12 bg-gray-300"></div>
          <div className="text-center">
            <div className="text-2xl font-bold text-indigo-600">2.5M+</div>
            <div className="text-sm text-gray-600">Goals achieved</div>
          </div>
          <div className="w-px h-12 bg-gray-300"></div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">50+</div>
            <div className="text-sm text-gray-600">Countries</div>
          </div>
        </div>

        <div className="flex justify-center gap-6 max-w-6xl mx-auto [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] mt-10">
          <TestimonialsColumn
            testimonials={firstColumn}
            direction="up"
            duration={15}
          />
          <TestimonialsColumn
            testimonials={secondColumn}
            className="hidden md:block"
            direction="down"
            duration={19}
          />
          <TestimonialsColumn
            testimonials={thirdColumn}
            className="hidden lg:block"
            direction="up"
            duration={17}
          />
        </div>

        {/* Trust footer */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-white/60 backdrop-blur-sm border border-gray-200 rounded-2xl p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-left">
                <h3 className="font-bold text-gray-900 mb-2">
                  Join the Success Community
                </h3>
                <p className="text-gray-600 text-sm">
                  Start your goal achievement journey today with thousands of
                  motivated individuals
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all">
                  Start Free Today
                </button>
                <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition-all">
                  View Success Stories
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-up {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }
        @keyframes scroll-down {
          0% {
            transform: translateY(-50%);
          }
          100% {
            transform: translateY(0);
          }
        }
        .animate-scroll-up {
          animation: scroll-up 30s linear infinite;
        }
        .animate-scroll-down {
          animation: scroll-down 30s linear infinite;
        }
      `}</style>
    </section>
  );
};
