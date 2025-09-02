"use client";
import { CheckIcon } from "lucide-react";
import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";
const pricingTiers = [
  {
    title: "Starter",
    monthlyPrice: 0,
    yearlyPrice: 0,
    buttonText: "Start Your Journey",
    popular: false,
    inverse: false,
    description: "Perfect for individuals starting their productivity journey",
    features: [
      "Track up to 3 active goals",
      "Daily progress logging",
      "Basic achievement badges",
      "7-day progress history",
      "Mobile app access",
      "Email reminders",
    ],
  },
  {
    title: "Focus Pro",
    monthlyPrice: 12,
    yearlyPrice: 96,
    buttonText: "Supercharge Your Goals",
    popular: true,
    inverse: true,
    description: "For serious goal achievers who want unlimited potential",
    features: [
      "Unlimited goals & categories",
      "Advanced progress analytics",
      "Custom achievement system",
      "Habit streak tracking",
      "Goal sharing & accountability",
      "Priority support",
      "Data export & insights",
      "Productivity coaching tips",
      "Calendar integrations",
    ],
  },
  {
    title: "Team Elite",
    monthlyPrice: 29,
    yearlyPrice: 290,
    buttonText: "Transform Your Team",
    popular: false,
    inverse: false,
    description:
      "Built for teams and organizations pursuing collective success",
    features: [
      "Everything in Focus Pro",
      "Team goal collaboration",
      "Group challenges & leaderboards",
      "Manager dashboard & reports",
      "Custom branding options",
      "Advanced team analytics",
      "Dedicated account manager",
      "Priority implementation support",
      "Custom integrations",
      "Advanced security & compliance",
    ],
  },
];

export const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);
  const [hoveredTier, setHoveredTier] = useState<number | null>(null);

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_1000px_600px_at_50%_-200px,rgba(120,119,198,0.08),transparent)]"></div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-[640px] mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-2 bg-white/80 backdrop-blur-sm border border-purple-200 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-gray-700 leading-none">
              Simple, transparent pricing
            </span>
          </div>
          <h2 className="text-3xl md:text-[54px] md:leading-[60px] font-bold tracking-tighter bg-gradient-to-b from-black to-[#001e80] text-transparent bg-clip-text">
            Invest in Your Success
          </h2>
          <p className="text-[22px] leading-[30px] tracking-tight text-[#010d3e] mt-5">
            Start free and scale as you achieve more. Every plan comes with our
            goal achievement guarantee and 30-day money-back promise.
          </p>
          <div className="relative flex items-center justify-center mt-8 max-w-xs mx-auto">
            {/* Toggle container */}
            <div className="flex relative bg-white/70 backdrop-blur-md border rounded-full p-1 px-2 w-full shadow-sm">
              {/* Sliding indicator */}
              <div
                className={`absolute top-1 left-1 w-1/2 h-[calc(100%-0.5rem)] bg-white rounded-full shadow-md transform transition-transform duration-300 ease-in-out border ${
                  isYearly ? "translate-x-36" : "translate-x-0"
                }`}
              ></div>

              {/* Monthly Button */}
              <button
                onClick={() => setIsYearly(false)}
                className={`flex-1 text-center py-2 z-10 text-sm font-medium transition-colors duration-300 ${
                  !isYearly
                    ? "text-purple-600 font-semibold"
                    : "text-gray-600 hover:text-gray-900 "
                }`}
              >
                Monthly
              </button>

              {/* Yearly Button */}
              <button
                onClick={() => setIsYearly(true)}
                className={`flex-1 text-center py-2 z-10 text-sm font-medium transition-colors duration-300 flex items-center justify-center gap-2 mr-1 ${
                  isYearly
                    ? "text-purple-600 font-semibold"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Yearly
                <span className="bg-green-500 backdrop-blur-sm text-white px-2 py-0.5 rounded-full text-xs font-bold border border-green-300/50">
                  🔥 33% OFF
                </span>
              </button>
            </div>
          </div>
          <div className="text-center transition-all duration-300">
            {isYearly ? (
              <div className="flex items-center gap-2 text-sm justify-center">
                <div className="flex items-center gap-1 text-green-600 font-medium">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Smart choice!</span>
                </div>
                <span className="text-gray-600">You'll save $96 per year</span>
              </div>
            ) : (
              <div className="text-sm text-gray-500">
                <span>💡 </span>
                Switch to yearly and save money
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-8 items-center mt-16 lg:flex-row lg:items-center lg:justify-center">
          {pricingTiers.map((tier, index) => {
            const currentPrice = isYearly
              ? tier.yearlyPrice
              : tier.monthlyPrice;
            const isHovered = hoveredTier === index;

            return (
              <div
                key={tier.title}
                onMouseEnter={() => setHoveredTier(index)}
                onMouseLeave={() => setHoveredTier(null)}
                className={`
                  relative flex-col p-8 border rounded-3xl shadow-xl max-w-sm w-full transition-all duration-300 group hover:scale-105 justify-center items-center
                  ${
                    tier.inverse
                      ? "border-purple-300 bg-gradient-to-b from-purple-600 to-indigo-600 text-white scale-100"
                      : "border-gray-200 bg-white hover:border-purple-200 hover:shadow-2xl "
                  }
                  ${isHovered ? "shadow-2xl scale-105" : ""}
                `}
              >
                {/* Popular badge */}
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-black text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      🔥{" "}
                      <motion.span
                        animate={{
                          backgroundPositionX: "-100%",
                        }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                          repeatType: "loop",
                        }}
                        className="bg-[linear-gradient(to_right,#dd7ddf,#e1cd86,#bbcb92,#71c2ef,#3bffff,#dd7ddf,#e1cd86,#bbcb92,#71c2ef,#3bffff)] [background-size:200%] text-transparent bg-clip-text font-bold"
                      >
                        Most Popular
                      </motion.span>
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3
                      className={`text-xl font-bold ${
                        tier.inverse ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {tier.title}
                    </h3>
                    <p
                      className={`text-sm mt-1 ${
                        tier.inverse ? "text-purple-100" : "text-gray-600"
                      }`}
                    >
                      {tier.description}
                    </p>
                  </div>
                </div>

                {/* Pricing */}
                <div className="flex items-baseline gap-2 mt-6 mb-2">
                  <span
                    className={`text-5xl font-bold tracking-tighter leading-none ${
                      tier.inverse ? "text-white" : "text-gray-900"
                    }`}
                  >
                    ${currentPrice}
                  </span>
                  <span
                    className={`text-lg font-medium ${
                      tier.inverse ? "text-purple-200" : "text-gray-500"
                    }`}
                  >
                    /{isYearly ? "year" : "month"}
                  </span>
                </div>

                {isYearly && tier.monthlyPrice > 0 && (
                  <div
                    className={`text-sm ${
                      tier.inverse ? "text-purple-200" : "text-gray-600"
                    }`}
                  >
                    Billed annually (${Math.round(currentPrice / 12)}/month)
                  </div>
                )}

                {/* CTA Button */}
                <button
                  className={`
                    w-full mt-6 px-6 py-4 rounded-xl font-semibold transition-all duration-300 relative overflow-hidden group/btn
                    ${
                      tier.inverse
                        ? "bg-white text-purple-600 hover:bg-purple-50 shadow-lg hover:shadow-xl"
                        : "bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 shadow-lg hover:shadow-xl hover:scale-105"
                    }
                  `}
                >
                  <span className="relative z-10">{tier.buttonText}</span>
                  {!tier.inverse && (
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>
                  )}
                </button>

                {/* Features */}
                <ul className="flex flex-col gap-4 mt-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="text-sm flex items-start gap-3"
                    >
                      <CheckIcon
                        className={`size-5 flex-shrink-0 mt-0.5 ${
                          tier.inverse ? "text-green-300" : "text-green-500"
                        }`}
                      />
                      <span
                        className={
                          tier.inverse ? "text-purple-100" : "text-gray-700"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Value highlight for popular plan */}
                {tier.popular && (
                  <div className="mt-6 p-3 bg-white/10 backdrop-blur-sm rounded-lg">
                    <div className="text-sm font-medium text-purple-100 mb-1">
                      🎯 Success Guarantee
                    </div>
                    <div className="text-xs text-purple-200">
                      Achieve 3+ meaningful goals in 90 days or get your money
                      back
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap justify-center items-center gap-8 mt-16 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
              <CheckIcon className="size-3 text-green-600" />
            </div>
            <span>30-day money-back guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 text-xs">🔒</span>
            </div>
            <span>Cancel anytime</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-purple-600 text-xs">💎</span>
            </div>
            <span>No setup fees</span>
          </div>
        </div>
      </div>
    </section>
  );
};
