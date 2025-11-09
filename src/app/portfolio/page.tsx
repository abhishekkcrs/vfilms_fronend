import RotatingFlower from '@/components/RotatingFlower';

export default function PortfolioPage() {
  return (
    <div className="min-h-screen relative overflow-hidden pt-20 lg:pt-24" style={{ backgroundImage: "url('/images/@bg.png')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Section */}
          <div className="space-y-8 relative">
            {/* Rotating Flower Background */}
            <div className="absolute -left-20 -top-20 w-96 h-96 opacity-20">
              <RotatingFlower />
            </div>

            <div className="relative z-10 space-y-6">
              <h3 className="text-2xl sm:text-3xl font-sans text-[#2C2C2C] font-semibold">
                A montage of familiar faces and names.
              </h3>
              <p className="text-base sm:text-lg text-[#2C2C2C] leading-relaxed font-sans max-w-lg">
                Some stories come from the biggest names. Others begin with bold, rising voices. We've been fortunate to walk alongside both - listening, creating, and building stories that matter.
              </p>

              {/* Statistic Cards */}
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                {[
                  { number: '85+', label: 'Projects' },
                  { number: '50+', label: 'Happy Clients' },
                  { number: '10+', label: 'Experts Team' },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="bg-[#FFFACD] p-6 rounded-lg shadow-md transform rotate-[-1deg] hover:rotate-0 transition-transform"
                  >
                    <div className="text-4xl sm:text-5xl font-bold text-[#2C2C2C] mb-2">
                      {stat.number}
                    </div>
                    <div className="text-sm sm:text-base text-[#2C2C2C] font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="relative">
            <div className="space-y-8">
              <h2 
                className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif italic text-[#1e3a5f] leading-tight"
                style={{ fontFamily: 'var(--font-playfair), serif' }}
              >
                Every project is more than just a brief - it's a new chapter waiting to be written.
              </h2>
              <p 
                className="text-2xl sm:text-3xl lg:text-4xl font-serif italic text-[#1e3a5f]"
                style={{ fontFamily: 'var(--font-playfair), serif' }}
              >
                Together, we've crafted tales that inspire, connect, and endure.
              </p>

              {/* Scattered Logos */}
              <div className="relative mt-12 h-64 sm:h-80">
                <div className="absolute top-0 left-0 text-red-600 font-bold text-2xl opacity-40 transform rotate-12">
                  Coca-Cola
                </div>
                <div className="absolute top-8 right-4 text-red-600 font-bold text-xl opacity-40">
                  TED
                </div>
                <div className="absolute top-24 left-8 text-[#FF5733] font-semibold text-xl opacity-40 transform -rotate-12">
                  ARTON
                </div>
                <div className="absolute top-32 right-12 text-[#1e3a5f] font-bold text-2xl opacity-40 transform rotate-45">
                  DF
                </div>
                <div className="absolute bottom-24 left-4 text-[#1e3a5f] font-semibold text-xl opacity-40 transform rotate-12">
                  Serve
                </div>
                <div className="absolute bottom-16 right-8 text-red-600 font-bold text-xl opacity-40 transform -rotate-12">
                  TED
                </div>
                <div className="absolute bottom-8 left-16 text-[#1e3a5f] font-semibold text-lg opacity-40 transform rotate-45">
                  Fra
                </div>
              </div>

              {/* Mountain Illustration */}
              <div className="mt-8">
                <svg viewBox="0 0 300 150" className="w-full h-auto">
                  {/* Sun */}
                  <circle cx="250" cy="30" r="20" fill="#FF5733" opacity="0.8"/>
                  {[...Array(8)].map((_, i) => {
                    const angle = (i * 45) * (Math.PI / 180);
                    const x1 = 250 + 25 * Math.cos(angle);
                    const y1 = 30 + 25 * Math.sin(angle);
                    const x2 = 250 + 30 * Math.cos(angle);
                    const y2 = 30 + 30 * Math.sin(angle);
                    return (
                      <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#FF5733" strokeWidth="2" opacity="0.8"/>
                    );
                  })}
                  {/* Mountains */}
                  <polygon points="0,150 50,80 100,100 150,60 200,90 250,70 300,100 300,150" fill="#1e3a5f" opacity="0.6"/>
                  <polygon points="20,150 70,90 120,110 170,70 220,100 280,80 300,110 300,150" fill="#FF5733" opacity="0.5"/>
                  {/* Trees */}
                  {[60, 120, 180, 240].map((x, i) => (
                    <g key={i}>
                      <line x1={x} y1="120" x2={x} y2="150" stroke="#1e3a5f" strokeWidth="3"/>
                      <polygon points={`${x-8},120 ${x},100 ${x+8},120`} fill="#1e3a5f" opacity="0.7"/>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

