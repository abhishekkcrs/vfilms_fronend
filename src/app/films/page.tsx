'use client';

import Link from 'next/link';
import RotatingFlower from '@/components/RotatingFlower';

export default function FilmsPage() {
  return (
    <div className="min-h-screen relative overflow-hidden pt-20 lg:pt-24" style={{ backgroundImage: "url('/images/@bg.png')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {/* Back Button */}
        <Link 
          href="/services"
          className="inline-flex items-center space-x-2 mb-8 text-[#FF6B4A] hover:text-[#FF5733] transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="font-medium">Back</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Section */}
          <div className="relative">
            {/* Rotating Flower Background */}
            <div className="absolute -left-20 -top-20 w-96 h-96 opacity-20 hidden lg:block">
              <RotatingFlower />
            </div>

            {/* Central Card */}
            <div className="relative z-10 bg-white rounded-lg shadow-xl p-4 border border-gray-200">
              <div className="relative overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg" style={{ aspectRatio: '4/3' }}>
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 mx-auto bg-gray-400 rounded-lg flex items-center justify-center">
                      <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17 10.5V7a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h12a1 1 0 001-1v-3.5l4 4v-11l-4 4z"/>
                      </svg>
                    </div>
                    <p className="text-gray-500 text-sm">Film Production Studio</p>
                  </div>
                </div>
              </div>
              <div className="text-center mt-4">
                <h3 className="text-xl sm:text-2xl font-sans text-[#2C2C2C] font-semibold">
                  Film Production
                </h3>
              </div>
            </div>

            {/* Decorative Icons */}
            <div className="hidden lg:block absolute -bottom-20 left-0">
              <svg viewBox="0 0 100 100" className="w-32 h-32 text-[#1e3a5f] opacity-30">
                <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" fill="none"/>
                <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="2" fill="none"/>
                <line x1="50" y1="10" x2="50" y2="30" stroke="currentColor" strokeWidth="2"/>
                <line x1="50" y1="70" x2="50" y2="90" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
          </div>

          {/* Right Section */}
          <div className="space-y-6 lg:space-y-8">
            {/* Quote */}
            <div>
              <h2 
                className="text-2xl sm:text-3xl lg:text-4xl font-serif italic text-[#2C2C2C] mb-2"
                style={{ fontFamily: 'var(--font-playfair), serif' }}
              >
                "Filmmaking is a chance to live many lifetimes." – Robert Altman
              </h2>
              <svg className="w-full h-4 mt-2" viewBox="0 0 400 20" preserveAspectRatio="none">
                <path d="M 0 10 Q 100 5, 200 10 T 400 10" stroke="#1e3a5f" strokeWidth="3" fill="none" strokeLinecap="round"/>
              </svg>
            </div>

            {/* Body Text */}
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-[#2C2C2C] leading-relaxed font-sans">
                Who says films are just an escape? We see them as a way to live many lives – to feel, to explore, and to tell stories that stay. And with each film, we carry new memories and new reasons to keep creating.
              </p>
            </div>

            {/* Services List */}
            <div className="pt-4">
              <h3 className="text-xl sm:text-2xl font-sans text-[#2C2C2C] font-semibold mb-4">
                V crafts:
              </h3>
              <ul className="space-y-2 text-base sm:text-lg text-[#2C2C2C] font-sans">
                <li className="flex items-start">
                  <span className="text-[#FF6B4A] mr-2">•</span>
                  <span>Documentaries</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6B4A] mr-2">•</span>
                  <span>Corporate Videos</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6B4A] mr-2">•</span>
                  <span>2D Animation Videos</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6B4A] mr-2">•</span>
                  <span>3D Animation Videos</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <div className="pt-6 flex items-center space-x-2 group cursor-pointer">
              <span className="text-lg sm:text-xl text-[#2C2C2C] font-sans">Explore Now</span>
              <svg className="w-6 h-6 text-[#FF6B4A] group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

