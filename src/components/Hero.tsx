import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background with multiple layers */}
      <div className="absolute inset-0 z-0">
        {/* Primary background image */}
        <img
          src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Modern creative workspace with team collaboration"
          className="w-full h-full object-cover"
        />
        {/* Enhanced gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a]/90 via-[#1e293b]/85 to-[#334155]/80"></div>
        
        {/* Animated geometric shapes with better colors */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#3b82f6]/30 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-48 h-48 bg-[#8b5cf6]/25 rounded-full blur-2xl animate-bounce"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-[#06b6d4]/20 rounded-full blur-lg animate-ping"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Main Heading */}
            <div className="space-y-6 mb-8">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight drop-shadow-lg">
                We Build
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#06b6d4] via-[#3b82f6] to-[#8b5cf6] animate-gradient">
                  Digital Dreams
                </span>
                <span className="block text-4xl sm:text-5xl lg:text-6xl text-white/95">Into Reality</span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-white/90 max-w-2xl leading-relaxed drop-shadow-md">
                Transform your vision into powerful digital experiences that captivate audiences 
                and drive unprecedented growth for your business.
              </p>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center lg:justify-start">
              <a href="#contact">
                <button className="group bg-gradient-to-r from-[#06b6d4] to-[#3b82f6] text-white px-10 py-5 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-[#06b6d4]/25 hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3 drop-shadow-lg">
                  <span>Start Your Journey</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                </button>
              </a>
            </div>
          </div>

          {/* Right Content - Empty space for balance */}
          <div className="lg:col-span-5 mt-12 lg:mt-0">
            <div className="relative">
              {/* Background decoration */}
              <div className="absolute -inset-4 bg-gradient-to-r from-[#06b6d4]/20 to-[#8b5cf6]/20 rounded-3xl blur-xl -z-10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;