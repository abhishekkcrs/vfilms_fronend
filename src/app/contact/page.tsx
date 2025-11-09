'use client';

import { useState } from 'react';
import RotatingFlower from '@/components/RotatingFlower';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen relative overflow-hidden pt-20 lg:pt-24" style={{ backgroundImage: "url('/images/@bg.png')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Section - Flower */}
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

          {/* Right Section - Contact Form */}
          <div className="flex flex-col justify-center space-y-6 lg:space-y-8 order-1 lg:order-2 px-2 sm:px-4 lg:px-0">
            {/* Headline */}
            <h2 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#2C2C2C]"
              style={{ fontFamily: 'var(--font-playfair), serif' }}
            >
              Join the Story
            </h2>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-[#2C2C2C] font-sans">
              Ready to bring your vision to life? Let's talk.
            </p>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name*"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B4A] focus:border-transparent font-sans"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Your email*"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B4A] focus:border-transparent font-sans"
                />
              </div>
              <div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B4A] focus:border-transparent font-sans"
                />
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder="Your message*"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B4A] focus:border-transparent font-sans resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#FF6B4A] text-white px-8 py-3 rounded-lg hover:bg-[#FF5733] transition-colors font-medium text-lg"
              >
                Submit
              </button>
            </form>

            {/* Descriptive Text */}
            <div className="max-w-lg pt-4">
              <p className="text-sm sm:text-base text-[#2C2C2C] leading-relaxed font-sans">
                Whether you have an idea, a question, or simply want to explore how V can work together, V're just a message away. Let's catch up over coffee. Great stories always begin with a good conversation.
              </p>
            </div>

            {/* Contact Information */}
            <div className="pt-4 space-y-2">
              <p className="text-sm sm:text-base text-[#2C2C2C] font-sans">
                <a href="mailto:vernita@varnanfilms.co.in" className="hover:text-[#FF6B4A] transition-colors">
                  vernita@varnanfilms.co.in
                </a>
              </p>
              <p className="text-sm sm:text-base text-[#2C2C2C] font-sans">
                <a href="tel:+919873684567" className="hover:text-[#FF6B4A] transition-colors">
                  +91 98736 84567
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

