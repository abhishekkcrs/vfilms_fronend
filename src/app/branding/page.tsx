'use client';

import Link from 'next/link';
import RotatingFlower from '@/components/RotatingFlower';

export default function BrandingPage() {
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

        {/* Header Quote */}
        <div className="text-center mb-8 lg:mb-12">
          <h2 
            className="text-2xl sm:text-3xl lg:text-4xl font-serif italic text-[#2C2C2C] mb-2"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            "A brand is a voice, and a product is a souvenir." - Lisa Gansky
          </h2>
          <svg className="w-full max-w-2xl mx-auto h-4 mt-2" viewBox="0 0 600 20" preserveAspectRatio="none">
            <path d="M 0 10 Q 150 5, 300 10 T 600 10" stroke="#1e3a5f" strokeWidth="3" fill="none" strokeLinecap="round"/>
          </svg>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Section */}
          <div className="relative">
            {/* Rotating Flower Background */}
            <div className="absolute -left-20 -top-20 w-96 h-96 opacity-20 hidden lg:block">
              <RotatingFlower />
            </div>

            {/* Central Card */}
            <div className="relative z-10 bg-white rounded-lg shadow-xl p-4 border border-gray-200">
              <div className="relative overflow-hidden bg-gradient-to-br from-orange-100 to-pink-100 rounded-lg" style={{ aspectRatio: '4/3' }}>
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-orange-400 to-pink-500 rounded-lg flex items-center justify-center">
                      <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    </div>
                    <p className="text-gray-600 text-sm">Branding Workspace</p>
                  </div>
                </div>
              </div>
              <div className="text-center mt-4">
                <h3 className="text-xl sm:text-2xl font-sans text-[#2C2C2C] font-semibold">
                  Branding
                </h3>
              </div>
            </div>

            {/* Decorative Icons */}
            <div className="hidden lg:block absolute -bottom-20 left-0">
              <svg viewBox="0 0 100 100" className="w-32 h-32 text-[#1e3a5f] opacity-30">
                <circle cx="50" cy="30" r="15" stroke="currentColor" strokeWidth="2" fill="none"/>
                <path d="M 35 50 Q 50 40, 65 50" stroke="currentColor" strokeWidth="2" fill="none"/>
                <path d="M 35 70 Q 50 60, 65 70" stroke="currentColor" strokeWidth="2" fill="none"/>
                <circle cx="50" cy="85" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
            </div>
          </div>

          {/* Right Section */}
          <div className="space-y-6 lg:space-y-8">
            {/* Body Text */}
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-[#2C2C2C] leading-relaxed font-sans">
                A brand isn't just what you see - it's what you remember, what you carry home, and what you trust.
              </p>
              <p className="text-base sm:text-lg text-[#2C2C2C] leading-relaxed font-sans">
                We shape brands that people remember, return to, and fall in love with.
              </p>
            </div>

            {/* Services List */}
            <div className="pt-4">
              <h3 className="text-xl sm:text-2xl font-sans text-[#2C2C2C] font-semibold mb-4">
                V creates:
              </h3>
              <ul className="space-y-2 text-base sm:text-lg text-[#2C2C2C] font-sans">
                <li className="flex items-start">
                  <span className="text-[#FF6B4A] mr-2">•</span>
                  <span>Branding & Communication</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6B4A] mr-2">•</span>
                  <span>Market Mapping</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6B4A] mr-2">•</span>
                  <span>Content Management</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6B4A] mr-2">•</span>
                  <span>Social Media Management</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6B4A] mr-2">•</span>
                  <span>Rebranding</span>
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

