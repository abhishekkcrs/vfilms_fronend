import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      title: 'Film Production',
      gradient: 'from-blue-400 to-purple-500',
      description: 'Professional video production services',
      href: '/films'
    },
    {
      title: 'Branding',
      gradient: 'from-orange-400 to-pink-500',
      description: 'Complete branding solutions',
      href: '/branding'
    },
    {
      title: 'Art Curation',
      gradient: 'from-yellow-400 to-red-500',
      description: 'Curated art experiences',
      href: '/art-curation'
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden pt-20 lg:pt-24" style={{ backgroundImage: "url('/images/@bg.png')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h1 
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif text-[#2C2C2C] mb-4 relative inline-block"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            The storyboard reveals the breadth of our craft.
            <svg className="absolute -bottom-2 left-0 right-0 h-3" viewBox="0 0 600 20" preserveAspectRatio="none">
              <path d="M 0 10 Q 150 5, 300 10 T 600 10" stroke="#1e3a5f" strokeWidth="3" fill="none" strokeLinecap="round"/>
            </svg>
          </h1>
        </div>

        {/* Polaroid Images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Link
              key={index}
              href={service.href}
              className="relative transform hover:scale-105 transition-transform block"
              style={{
                transform: `rotate(${index === 0 ? '-2deg' : index === 1 ? '1deg' : '-1deg'})`,
              }}
            >
              {/* Tape */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                <div className="bg-[#F5E6D3] w-16 h-6 rounded-sm shadow-sm"></div>
              </div>

              {/* Polaroid Frame */}
              <div className="bg-white p-4 shadow-xl">
                <div className="relative overflow-hidden" style={{ aspectRatio: '4/5' }}>
                  <div className={`w-full h-full bg-gradient-to-br ${service.gradient} flex items-center justify-center`}>
                    <span className="text-white text-sm font-medium opacity-80">{service.title}</span>
                  </div>
                </div>
                <div className="text-center mt-4">
                  <h3 className="text-lg sm:text-xl font-sans text-[#2C2C2C] font-semibold">
                    {service.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

