'use client';

import Link from 'next/link';
import RotatingFlower from '@/components/RotatingFlower';

export default function ArtCurationPage() {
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
              <div className="relative overflow-hidden bg-gradient-to-br from-yellow-100 to-orange-100 rounded-lg" style={{ aspectRatio: '4/3' }}>
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-yellow-400 to-red-500 rounded-lg flex items-center justify-center">
                      <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    </div>
                    <p className="text-gray-600 text-sm">Art Curation Event</p>
                  </div>
                </div>
              </div>
              <div className="text-center mt-4">
                <h3 className="text-xl sm:text-2xl font-sans text-[#2C2C2C] font-semibold">
                  Art Curation
                </h3>
              </div>
            </div>

            {/* Decorative Icon */}
            <div className="hidden lg:block absolute -bottom-20 left-0">
              <svg viewBox="0 0 100 100" className="w-32 h-32 text-[#1e3a5f] opacity-30">
                <rect x="20" y="20" width="30" height="30" stroke="currentColor" strokeWidth="2" fill="none"/>
                <rect x="50" y="50" width="30" height="30" stroke="currentColor" strokeWidth="2" fill="none"/>
                <line x1="35" y1="35" x2="65" y2="65" stroke="currentColor" strokeWidth="2"/>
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
                "V take art where it belongs, to the people." - Vernita Verma
              </h2>
              <svg className="w-full h-4 mt-2" viewBox="0 0 400 20" preserveAspectRatio="none">
                <path d="M 0 10 Q 100 5, 200 10 T 400 10" stroke="#1e3a5f" strokeWidth="3" fill="none" strokeLinecap="round"/>
              </svg>
            </div>

            {/* Body Text */}
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-[#2C2C2C] leading-relaxed font-sans">
                Art isn't meant to sit on distant walls - it's meant to breathe, to travel, to belong.
              </p>
              <p className="text-base sm:text-lg text-[#2C2C2C] leading-relaxed font-sans">
                Through every festival, every performance, and every gathering, we help stories find their stage and their people.
              </p>
            </div>

            {/* Services List */}
            <div className="pt-4">
              <h3 className="text-xl sm:text-2xl font-sans text-[#2C2C2C] font-semibold mb-4">
                V curates:
              </h3>
              <ul className="space-y-2 text-base sm:text-lg text-[#2C2C2C] font-sans">
                <li className="flex items-start">
                  <span className="text-[#FF6B4A] mr-2">•</span>
                  <span>Art Festivals</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6B4A] mr-2">•</span>
                  <span>Live Performances</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6B4A] mr-2">•</span>
                  <span>Community Events</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6B4A] mr-2">•</span>
                  <span>Cultural Storytelling</span>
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

