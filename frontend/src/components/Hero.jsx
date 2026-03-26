import React from 'react';
import { Calculator } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative overflow-hidden pt-20 pb-32" id="home">
      {/* Background blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse"></div>
      <div className="absolute top-20 right-1/4 w-80 h-80 bg-fuchsia-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-t from-gray-900 to-transparent z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            <span className="block text-white">Next-Gen</span>
            <span className="block bg-gradient-to-r from-purple-400 via-fuchsia-500 to-purple-600 bg-clip-text text-transparent">
              Smart Calculator
            </span>
          </h1>
          
          <p className="mt-4 text-xl md:text-2xl text-gray-400 mb-10">
            Fast. Secure. Beautifully Designed. Experience the ultimate developer tool for mathematical evaluations.
          </p>

          <div className="flex justify-center">
            <a 
              href="#calculator"
              className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-300 ease-in-out rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 glow-primary-strong hover:scale-105"
            >
              <Calculator className="mr-2" size={24} />
              Start Calculating
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
