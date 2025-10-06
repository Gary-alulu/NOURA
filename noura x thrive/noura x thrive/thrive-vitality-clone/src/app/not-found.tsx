'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function NotFound() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight
    });
    setIsClient(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-secondary text-coffee font-sans relative overflow-hidden">
      {/* Floating Particles */}
      <AnimatePresence>
        {isClient && [...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              opacity: 0,
              x: Math.random() * dimensions.width,
              y: Math.random() * dimensions.height
            }}
            animate={{
              opacity: [0.2, 0.5, 0.2],
              x: Math.random() * dimensions.width,
              y: Math.random() * dimensions.height,
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute w-3 h-3 rounded-full bg-beige opacity-50"
          />
        ))}
      </AnimatePresence>
      {/* Optional: Background Accents */}
      <div className="absolute inset-0 opacity-20">
        {/* Example: Subtle wave patterns or coffee rings */}
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="coffeeGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D2B48C" />
              <stop offset="100%" stopColor="#F5DEB3" />
            </radialGradient>
          </defs>
          <circle cx="20" cy="20" r="15" fill="url(#coffeeGradient)" opacity="0.3" />
          <circle cx="80" cy="80" r="25" fill="url(#coffeeGradient)" opacity="0.2" />
          <circle cx="50" cy="50" r="30" fill="url(#coffeeGradient)" opacity="0.1" />
        </svg>
      </div>

      {/* Branding */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-10">
        <h1 className="text-3xl font-bold text-stone-900">Noura Aesthetic Studio</h1>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 text-center"
      >
        {/* Main Visual (Animated 404) */}
        <div className="flex justify-center items-center space-x-4 mb-8">
          {[4, 0, 4].map((digit, index) => (
            <div key={index} className="relative w-32 h-48 md:w-48 md:h-64 overflow-hidden">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: '100%' }}
                transition={{ duration: 1.5, delay: index * 0.3, ease: "easeOut" }}
                className="absolute bottom-0 left-0 w-full bg-coffee rounded-lg shadow-lg"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)', boxShadow: 'inset 0 0 20px rgba(255,255,255,0.2), 0 10px 20px rgba(0,0,0,0.15)' }}
              >
                <span 
                  className="absolute inset-0 flex items-center justify-center text-offwhite font-extrabold" 
                  style={{ 
                    fontSize: '10rem', 
                    lineHeight: '1',
                    textShadow: '0 2px 4px rgba(0,0,0,0.2)',
                    background: 'linear-gradient(to bottom, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.2) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>
                  {digit}
                </span>
              </motion.div>
              <span className="absolute inset-0 flex items-center justify-center text-taupe font-extrabold" style={{ fontSize: '10rem', lineHeight: '1' }}>
                {digit}
              </span>
            </div>
          ))}
        </div>

        {/* Message Section */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-coffee">Oops! This page couldn't be found.</h2>
        <p className="text-lg md:text-xl text-taupe mb-8 max-w-2xl mx-auto">
          Looks like you've wandered off the path. Don't worry — let's guide you back to wellness.
        </p>

        {/* Navigation Options */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="px-6 py-3 rounded-full bg-offwhite text-coffee hover:bg-sand transition-colors duration-300">
            Home
          </Link>
          <Link href="/services" className="px-6 py-3 rounded-full bg-offwhite text-coffee hover:bg-sand transition-colors duration-300">
            Our Services
          </Link>
          <Link href="/contact" className="px-6 py-3 rounded-full bg-offwhite text-coffee hover:bg-sand transition-colors duration-300">
            Contact Us
          </Link>
          <Link href="/book" className="px-8 py-3 rounded-full bg-coffee text-offwhite font-bold hover:bg-coffee/90 transition-colors duration-300 shadow-lg">
            Book Now
          </Link>
        </div>

        {/* Tagline Ideas */}
        <p className="text-md text-taupe mt-12 italic">
          "Every wrong turn can lead to renewal."
        </p>
      </motion.div>

      {/* Footer with essential details */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center text-taupe text-sm w-full max-w-2xl">
        <div className="flex justify-center space-x-8 mb-4">
          <a href="tel:+1234567890" className="hover:text-coffee transition-colors duration-300">📞 (123) 456-7890</a>
          <a href="mailto:hello@thrivevitality.com" className="hover:text-coffee transition-colors duration-300">✉️ hello@thrivevitality.com</a>
        </div>
        <p className="mb-2">📍 123 Wellness Way, Vitality Valley, VT 12345</p>
        <div className="flex justify-center space-x-6 mb-4">
          <a href="#" className="hover:text-coffee transition-colors duration-300">Instagram</a>
          <a href="#" className="hover:text-coffee transition-colors duration-300">Facebook</a>
          <a href="#" className="hover:text-coffee transition-colors duration-300">Twitter</a>
        </div>
        <p className="text-xs">&copy; {new Date().getFullYear()} Noura Aesthetic Studio. All rights reserved.</p>
      </div>
    </div>
  );
}