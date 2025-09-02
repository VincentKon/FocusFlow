"use client";
import Image from "next/image";

const companyLogos: Record<string, any> = {
  "Acme Corp": "/assets/logo-acme.png",
  "Quantum Labs": "/assets/logo-quantum.png",
  "Echo Systems": "/assets/logo-echo.png",
  "Celestial Inc": "/assets/logo-celestial.png",
  "Pulse Tech": "/assets/logo-pulse.png",
  "Apex Solutions": "/assets/logo-apex.png",
};

const companies = [
  "Acme Corp",
  "Quantum Labs",
  "Echo Systems",
  "Celestial Inc",
  "Pulse Tech",
  "Apex Solutions",
];

export const LogoTicker = () => {
  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_800px_600px_at_50%_-200px,rgba(120,119,198,0.1),transparent)]"></div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-purple-200 rounded-full px-4 py-2 mb-4">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-gray-700">
              Trusted by teams worldwide
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-2">
            Powering productivity at leading companies
          </h2>
          <p className="text-gray-600 max-w-md mx-auto">
            From startups to Fortune 500s, teams choose FocusFlow to stay
            focused and achieve more.
          </p>
        </div>

        {/* Infinite scrolling logos */}
        <div className="relative w-full overflow-hidden">
          <div className="flex w-max animate-marquee">
            {[...companies, ...companies].map((company, index) => (
              <div key={index} className="mx-8 flex-shrink-0">
                <Image
                  src={companyLogos[company]}
                  alt={company}
                  width={200}
                  height={200}
                  className="h-12 w-auto object-contain opacity-70 hover:opacity-100 hover:scale-110 transition-all duration-300 cursor-pointer"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default LogoTicker;
