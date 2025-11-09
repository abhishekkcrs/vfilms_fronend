import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen relative overflow-hidden pt-20 lg:pt-24" style={{ backgroundImage: "url('/images/bg2.png')", backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Section */}
          <div className="space-y-8">
            {/* Sticky Note */}
            <div className="relative max-w-md">
              <div className="bg-[#FFFACD] p-6 lg:p-8 rounded-lg shadow-lg transform rotate-[-2deg] relative">
                {/* Paperclip */}
                <div className="absolute -top-2 left-8">
                  <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.74 2.76c-1.5-1.5-3.93-1.5-5.43 0L4.84 10.26c-1.5 1.5-1.5 3.93 0 5.43 1.5 1.5 3.93 1.5 5.43 0l7.47-7.5c.75-.75.75-1.97 0-2.72-.75-.75-1.97-.75-2.72 0L7.55 12.97c-.37.37-.37.97 0 1.34.37.37.97.37 1.34 0l7.47-7.5c1.5-1.5 3.93-1.5 5.43 0 1.5 1.5 1.5 3.93 0 5.43l-7.47 7.5c-1.5 1.5-3.93 1.5-5.43 0-1.5-1.5-1.5-3.93 0-5.43l7.47-7.5c.75-.75.75-1.97 0-2.72z"/>
                  </svg>
                </div>
                <p className="text-[#2C2C2C] text-sm sm:text-base leading-relaxed font-sans pt-4">
                  Some craft films. Some build brands. Some curate art. We bring it all together – a collective of storytellers driven by one belief: every project deserves to be more than just a message; it should become a masterpiece. From first spark to final frame, from raw ideas to timeless visuals – we shape stories that stay with you.
                </p>
              </div>
            </div>

            {/* India Gate Illustration */}
            <div className="max-w-md mt-12">
              <svg viewBox="0 0 200 150" className="w-full h-auto">
                {/* Base */}
                <rect x="80" y="100" width="40" height="30" fill="#F4C2A1" opacity="0.8"/>
                {/* Main structure */}
                <rect x="85" y="50" width="30" height="50" fill="#F4C2A1" opacity="0.8"/>
                {/* Archways */}
                <path d="M 90 50 Q 100 60 110 50" stroke="#FF5733" strokeWidth="2" fill="none"/>
                <path d="M 90 70 Q 100 80 110 70" stroke="#FF5733" strokeWidth="2" fill="none"/>
                <path d="M 90 90 Q 100 100 110 90" stroke="#FF5733" strokeWidth="2" fill="none"/>
                {/* Top */}
                <rect x="95" y="40" width="10" height="10" fill="#F4C2A1" opacity="0.8"/>
              </svg>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex flex-col items-center lg:items-start space-y-8">
            {/* Team Silhouettes */}
            <div className="relative w-full max-w-md">
              

              {/* Role Labels with Arrows */}
              <div className="relative mt-8 space-y-6">
                <div className="flex items-center space-x-2">
                  <svg className="w-24 h-8 text-[#1e3a5f]" viewBox="0 0 100 30">
                    <path d="M 10 15 Q 30 5, 50 15" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="5,5"/>
                    <path d="M 50 15 L 60 10" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <path d="M 50 15 L 60 20" stroke="currentColor" strokeWidth="2" fill="none"/>
                  </svg>
                  <span className="text-[#1e3a5f] font-serif italic text-lg" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                    Film Makers
                  </span>
                </div>
                <div className="flex items-center justify-end space-x-2">
                  <span className="text-[#1e3a5f] font-serif italic text-lg" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                    Art Curators
                  </span>
                  <svg className="w-24 h-8 text-[#1e3a5f]" viewBox="0 0 100 30">
                    <path d="M 90 15 Q 70 5, 50 15" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="5,5"/>
                    <path d="M 50 15 L 40 10" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <path d="M 50 15 L 40 20" stroke="currentColor" strokeWidth="2" fill="none"/>
                  </svg>
                </div>
                <div className="flex items-center justify-center">
                  <svg className="w-32 h-8 text-[#1e3a5f]" viewBox="0 0 150 30">
                    <path d="M 75 25 Q 75 5, 75 15" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="5,5"/>
                    <path d="M 75 15 L 70 5" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <path d="M 75 15 L 80 5" stroke="currentColor" strokeWidth="2" fill="none"/>
                  </svg>
                  <span className="text-[#1e3a5f] font-serif italic text-lg ml-2" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                    Branding Experts
                  </span>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="mt-12 text-center lg:text-left">
              <h2 
                className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif mb-6 text-[#1e3a5f] leading-tight"
                style={{ fontFamily: 'var(--font-playfair), serif' }}
              >
                Take a closer look at the stories V bring to life.
              </h2>
              <Link 
                href="/portfolio"
                className="inline-block bg-[#FF5733] text-white px-8 py-4 rounded-lg hover:bg-[#FF6B4A] transition-colors font-medium text-lg"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

