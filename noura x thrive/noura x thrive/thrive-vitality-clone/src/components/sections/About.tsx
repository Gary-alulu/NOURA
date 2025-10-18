'use client';

import { motion } from 'framer-motion';
import { Users, Award, Heart } from 'lucide-react';

const features = [
  {
    title: 'Personalized Care',
    description: 'Every service is thoughtfully curated to restore balance, enhance beauty and promote total wellbeing. We combine science-backed treatments with luxurious wellness experiences tailored to your unique needs.',
    icon: Heart,
  },
  {
    title: 'Expert Practitioners',
    description: 'Our team of top-in-class wellness and aesthetic professionals combines expertise with dedication. We blend advanced aesthetic treatments with rejuvenating therapies for transformative results.',
    icon: Users,
  },
  {
    title: 'Serene Environment',
    description: 'Whether you seek relaxation, restoration or transformation, our serene and calming environment provides the perfect setting for your wellness journey and timeless beauty.',
    icon: Award,
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Noura Aesthetic Studio
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Noura Aesthetic Studio is a modern wellness and beauty destination located in Parklands, Nairobi. 
            Inspired by the meaning of 'Noura' - light and radiance - our mission is to illuminate your natural 
            glow through advanced aesthetic treatments, rejuvenating therapies, and personalized care.
          </p>
        </motion.div>

        {/* Additional About Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
            We combine science-backed treatments with luxurious wellness experiences. Every service is thoughtfully 
            curated to restore balance, enhance beauty and promote total wellbeing in a serene and calming environment. 
            Whether you seek relaxation, restoration or transformation, Noura Aesthetic Studio is your premier 
            destination for timeless beauty and wellness.
          </p>
        </motion.div>

        {/* Our Vision Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-16 bg-gradient-to-r from-sand to-beige rounded-2xl p-8"
        >
          <h3 className="text-3xl font-serif text-coffee mb-6 text-center">
            Our Vision
          </h3>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Noura Aesthetic Studio is committed to growth, innovation, and excellence—always guided by the light and radiance that inspired our name. Our vision extends beyond treatments; it is about creating experiences, expanding horizons, and nurturing a legacy of beauty and wellness.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-sand rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-coffee" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-coffee mb-2">Expanding Horizons</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We aspire to grow our presence by opening new branches, bringing the Noura experience to more communities while staying true to our promise of elegance, care and personalized service.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-sand rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-coffee" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-coffee mb-2">Advancing Excellence</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  At Noura we continuously refine our craft, embracing new techniques, skills and innovations that elevate every experience and ensure our clients receive only the best.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-sand rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-coffee" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21c-4.418 0-8-1.79-8-4s3.582-4 8-4 8 1.79 8 4-3.582 4-8 4zM12 21c4.418 0 8-1.79 8-4s-3.582-4-8-4-8 1.79-8 4 3.582 4 8 4zM12 3v4M3 12h4M6.343 6.343l2.828 2.828M17.657 6.343l-2.828 2.828" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-coffee mb-2">Lasting Legacy</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Our goal is to establish Noura as more than a studio – a trusted name in beauty and wellness, synonymous with radiance, refinement, and timeless care for generations to come.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-sage-100 to-cream-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 bg-white/50 rounded-full flex items-center justify-center">
                    <svg className="w-16 h-16 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <p className="text-sage-700 font-medium">Mind, Body & Spirit</p>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-6 -right-6 w-24 h-24 border-4 border-sage-200 rounded-full opacity-30"
            />
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 w-16 h-16 bg-cream-300 rounded-full opacity-20"
            />
          </motion.div>

          {/* Right Content - Features */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="flex items-start space-x-4"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Call to Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12 mb-8"
        >
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-coffee to-coffee-600 text-white font-semibold text-lg rounded-full hover:from-coffee-600 hover:to-coffee-700 hover:shadow-xl transform hover:scale-105 transition-all duration-300 shadow-2xl border-2 border-white/20"
          >
            <Heart className="w-5 h-5 mr-2" />
            Book Your Consultation
          </a>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 bg-gray-50 rounded-2xl p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">1000+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">15+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">98%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
