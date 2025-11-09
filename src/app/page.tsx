import RotatingFlower from '@/components/RotatingFlower';

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden pt-20 lg:pt-24" style={{ backgroundImage: "url('/images/bg1.png')", backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-6rem)]">
          
          {/* Left Section - Flower with Logo */}
          <div className="relative flex items-center justify-center lg:justify-start order-2 lg:order-1">
            <div className="relative w-full max-w-[500px] aspect-square lg:aspect-auto lg:h-[600px]">
              {/* Rotating Flower Background */}
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                <RotatingFlower />
              </div>
              
              {/* Central Logo Overlay */}
              <div className="relative z-10 flex items-center justify-center h-full">
                <div className="text-center">
                  <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-none">
                    <span className="text-[#FF6B4A]">✓</span>
                    <span className="text-[#2C2C2C]">Films</span>
                  </h1>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - Text Content */}
          <div className="flex flex-col justify-center space-y-4 sm:space-y-6 lg:space-y-8 order-1 lg:order-2 px-2 sm:px-4 lg:px-0">
            {/* Main Headline */}
            <h2 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] font-serif"
              style={{ fontFamily: 'var(--font-playfair), serif' }}
            >
              <span className="text-[#1e3a5f] block">Varnan is where stories find</span>
              <span className="text-[#1e3a5f] block lg:ml-8 xl:ml-12 mt-1">their voice and form</span>
            </h2>

            {/* Sub-headline */}
            <div className="pt-2 sm:pt-4">
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-sans text-[#FF6B4A] tracking-wide">
                Films . Brands . Art
              </p>
            </div>

            {/* Body Paragraph */}
            <div className="pt-4 sm:pt-6 max-w-2xl">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-[#2C2C2C] leading-relaxed font-sans">
                Since 2009, V've been telling stories - stories of people. their journeys, and the places that shape them. Some begin in polished boardrooms, others in humble village squares. But every story starts the same way - by listening with intention. V believes it takes trust, patience, and an eye for the unseen to capture what truly matters. V doesn't just tell stories - V honors them.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
