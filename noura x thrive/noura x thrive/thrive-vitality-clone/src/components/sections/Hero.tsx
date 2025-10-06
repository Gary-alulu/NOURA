'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Hero() {
  const images = [
    { src: "/images/image1.jfif", alt: "Therapy Image 1", annotation: "Relaxing Aromatherapy" },
    { src: "/images/image2.jfif", alt: "Therapy Image 2", annotation: "Rejuvenating Massage" },
    { src: "/images/image3.jfif", alt: "Therapy Image 3", annotation: "Holistic Wellness Session" },
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-sage-50 via-cream-50 to-primary-50">
      <div className="absolute inset-0 bg-gradient-to-br from-sage-100/20 via-transparent to-primary-100/20"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Experience
              <span className="text-primary-600"> Transformative </span>
              Therapies
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Tailored to reclaim your vitality and enhance your overall well-being. 
              True wellness is a vibrant state of harmony where every aspect of your being flourishes through personalized care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="#services"
                  className="bg-coffee text-offwhite px-8 py-4 rounded-lg text-lg font-medium hover:bg-coffee/90 transition-colors duration-200 shadow-lg hover:shadow-xl"
                >
                  Explore Our Services
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="#contact"
                  className="border-2 border-coffee text-coffee px-8 py-4 rounded-lg text-lg font-medium hover:bg-coffee hover:text-offwhite transition-colors duration-200"
                >
                  Contact Us
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Content - Image Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
              <Image
                src={images[currentImageIndex].src}
                alt={images[currentImageIndex].alt}
                fill
                className="object-cover transition-opacity duration-500 ease-in-out"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}