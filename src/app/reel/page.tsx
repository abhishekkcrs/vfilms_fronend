'use client';

import RotatingFlower from '@/components/RotatingFlower';

export default function ReelPage() {

  return (
    <div className="min-h-screen relative overflow-hidden pt-20 lg:pt-24" style={{ backgroundImage: "url('/images/bg.jpg')", backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h1 
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif text-[#2C2C2C] mb-4"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            The Highlight Reel
          </h1>
          <p className="text-lg sm:text-xl text-[#2C2C2C] font-sans">
            Watch the magic we've captured.
          </p>
        </div>

        {/* Video Player Section */}
        <div className="max-w-5xl mx-auto">
          {/* Film Strip Frame */}
          <div className="relative">
            {/* Top Film Strip */}
            <div className="flex space-x-2 mb-2">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex-1 h-8 bg-gray-300 dot-pattern rounded-sm"></div>
              ))}
            </div>

            {/* Main Video Area with Film Strip Frame */}
            <div className="relative" style={{ aspectRatio: '16/9' }}>
              {/* Side Film Strips */}
              <div className="absolute left-0 top-0 bottom-0 w-4 flex flex-col space-y-2 py-2 z-10">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="flex-1 bg-gray-300 dot-pattern rounded-sm"></div>
                ))}
              </div>
              <div className="absolute right-0 top-0 bottom-0 w-4 flex flex-col space-y-2 py-2 z-10">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="flex-1 bg-gray-300 dot-pattern rounded-sm"></div>
                ))}
              </div>

              {/* Video Container */}
              <div className="relative bg-black rounded-lg overflow-hidden ml-4 mr-4 h-full">
                {/* YouTube iframe */}
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0&rel=0"
                  title="Video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>

                {/* Navigation Arrows */}
                <button className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg z-20">
                  <svg className="w-6 h-6 text-[#1e3a5f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg z-20">
                  <svg className="w-6 h-6 text-[#1e3a5f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Bottom Film Strip */}
            <div className="flex space-x-2 mt-2">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex-1 h-8 bg-gray-300 dot-pattern rounded-sm"></div>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="relative mt-16">
          {/* Vintage Camera Illustration */}
          <div className="absolute left-0 bottom-0 hidden lg:block">
            <svg viewBox="0 0 200 150" className="w-48 h-auto text-[#FF5733]">
              <rect x="60" y="40" width="80" height="60" rx="5" stroke="currentColor" strokeWidth="2" fill="none"/>
              <circle cx="100" cy="70" r="20" stroke="currentColor" strokeWidth="2" fill="none"/>
              <circle cx="100" cy="70" r="8" fill="currentColor"/>
              <rect x="50" y="100" width="100" height="30" rx="3" stroke="currentColor" strokeWidth="2" fill="none"/>
              <line x1="40" y1="50" x2="60" y2="50" stroke="currentColor" strokeWidth="2"/>
              <line x1="40" y1="90" x2="60" y2="90" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>

          {/* Rotating Mandala */}
          <div className="absolute right-0 bottom-0 w-64 h-64 opacity-20 hidden lg:block">
            <RotatingFlower />
          </div>
        </div>
      </div>
    </div>
  );
}

