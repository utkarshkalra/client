import React from "react";
import Image from "next/image";
interface HeroProps {
  className?: string;
}

const Hero: React.FC<HeroProps> = ({ className = "" }) => {
  return (
    <section className={`py-16 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                Get More From Your Money
                <span className="inline-block ml-2">
                  <div className="inline-flex items-center">
                    <div className="w-4 h-4 bg-green-500 rounded-sm mr-1"></div>
                    <div className="w-4 h-4 bg-orange-500 rounded-sm"></div>
                  </div>
                </span>
              </h1>

              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Maximize your earnings, invest wisely, and navigate markets with
                confidence for greater returns.
              </p>
            </div>

            <div className="space-y-4">
              <button className="bg-orange-500 text-white px-8 py-3 rounded-full hover:bg-orange-600 transition-colors duration-200 font-medium">
                Get in touch
              </button>
              <div className="w-16 h-1 bg-orange-500"></div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative">
              {/* Main hero image container */}
              <div className=" rounded-2xl p-8 relative overflow-hidden">
                <div className="relative z-20">
                  {/* Placeholder for hero image */}
                  <div className="w-full h-96  rounded-xl flex items-center justify-center">
                    <div className="text-center text-white">
                      <Image
                        src="/images/hero.png"
                        alt="Hero Image"
                        width={325}
                        height={325}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
