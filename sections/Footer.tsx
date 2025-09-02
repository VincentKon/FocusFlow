"use client";

import { MouseEvent, useState } from "react";

import Image from "next/image";

type SocialPlatform =
  | "twitter"
  | "instagram"
  | "linkedin"
  | "pinterest"
  | "youtube";

const SocialIcon = ({
  platform,
  className,
}: {
  platform: SocialPlatform;
  className?: string;
}) => {
  const icons = {
    twitter: "/assets/social-x.svg",
    instagram: "/assets/social-insta.svg",
    linkedin: "/assets/social-linkedin.svg",
    pinterest: "/assets/social-pin.svg",
    youtube: "/assets/social-youtube.svg",
  };
  return (
    <Image
      src={icons[platform]}
      alt={`${platform} icon`}
      className={className}
      width={20}
      height={20}
    />
  );
};

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail("");
    }
  };

  const footerLinks = {
    Product: [
      { name: "Features", href: "#features" },
      { name: "Pricing", href: "#pricing" },
      { name: "Integrations", href: "#integrations" },
      { name: "Mobile App", href: "#mobile" },
      { name: "API", href: "#api" },
    ],
    Company: [
      { name: "About Us", href: "#about" },
      { name: "Careers", href: "#careers" },
      { name: "Press", href: "#press" },
      { name: "Blog", href: "#blog" },
      { name: "Contact", href: "#contact" },
    ],
    Resources: [
      { name: "Help Center", href: "#help" },
      { name: "Success Stories", href: "#stories" },
      { name: "Community", href: "#community" },
      { name: "Templates", href: "#templates" },
      { name: "Webinars", href: "#webinars" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "#privacy" },
      { name: "Terms of Service", href: "#terms" },
      { name: "Cookie Policy", href: "#cookies" },
      { name: "GDPR", href: "#gdpr" },
      { name: "Security", href: "#security" },
    ],
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Brand section */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-lg blur-lg opacity-30"></div>
                  <Image
                    src={"/assets/logosaas.png"}
                    height={40}
                    width={40}
                    alt="Logo"
                    className="relative"
                  ></Image>
                </div>
                <span className="font-bold text-2xl text-white">FocusFlow</span>
              </div>

              <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                Transform your goals into achievements with intelligent
                tracking, motivational insights, and celebration moments that
                keep you moving forward.
              </p>

              {/* Newsletter signup */}
              <div className="space-y-4">
                <h3 className="font-semibold text-white">
                  Stay motivated with weekly tips
                </h3>
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleSubscribe}
                    disabled={subscribed}
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-indigo-700 transition-all disabled:opacity-50"
                  >
                    {subscribed ? "✓" : "Subscribe"}
                  </button>
                </div>
                {subscribed && (
                  <p className="text-green-400 text-sm">
                    🎉 You're subscribed! Check your inbox for a welcome gift.
                  </p>
                )}
              </div>
            </div>

            {/* Links sections */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {Object.entries(footerLinks).map(([category, links]) => (
                  <div key={category}>
                    <h3 className="font-semibold text-white mb-4">
                      {category}
                    </h3>
                    <ul className="space-y-3">
                      {links.map((link) => (
                        <li key={link.name}>
                          <a
                            href={link.href}
                            className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                          >
                            {link.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright and legal */}
          <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-gray-400">
            <p>&copy; 2024 FocusFlow, Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#privacy" className="hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#terms" className="hover:text-white transition-colors">
                Terms
              </a>
              <a href="#cookies" className="hover:text-white transition-colors">
                Cookies
              </a>
            </div>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400 mr-2">Follow us:</span>
            <div className="flex gap-3">
              {(
                [
                  "twitter",
                  "instagram",
                  "linkedin",
                  "pinterest",
                  "youtube",
                ] as SocialPlatform[]
              ).map((platform) => (
                <a
                  key={platform}
                  href={`#${platform}`}
                  className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-r hover:from-purple-600 hover:to-indigo-600 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <SocialIcon platform={platform} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Achievement stats */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-purple-400">2.5M+</div>
              <div className="text-sm text-gray-400">Goals Achieved</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-indigo-400">12K+</div>
              <div className="text-sm text-gray-400">Active Users</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">50+</div>
              <div className="text-sm text-gray-400">Countries</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-indigo-400">89%</div>
              <div className="text-sm text-gray-400">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
