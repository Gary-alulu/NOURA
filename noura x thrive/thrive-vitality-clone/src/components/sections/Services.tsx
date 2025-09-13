'use client';

import { motion } from 'framer-motion';
import { Heart, Zap, Leaf, Droplets, Snowflake, Sparkles } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    name: 'IV Treatments',
    description: 'Replenish vital nutrients and boost energy levels with customized formulations delivered directly into your bloodstream.',
    icon: Droplets,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
  },
  {
    name: 'Fat Freezing',
    description: 'Achieve targeted fat reduction with non-invasive cryolipolysis that freezes and eliminates fat cells for a sculpted physique.',
    icon: Snowflake,
    color: 'text-cyan-500',
    bgColor: 'bg-cyan-50',
  },
  {
    name: 'Wellness Therapy',
    description: 'Comprehensive wellness programs designed to optimize your health, combining ancient wisdom with modern medical science.',
    icon: Leaf,
    color: 'text-green-500',
    bgColor: 'bg-green-50',
  },
  {
    name: 'Energy Healing',
    description: 'Restore balance and vitality through energy-based therapies that harmonize mind, body, and spirit for optimal wellbeing.',
    icon: Zap,
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-50',
  },
  {
    name: 'Beauty Treatments',
    description: 'Enhance your natural beauty with advanced aesthetic treatments that rejuvenate and restore your skin\'s youthful appearance.',
    icon: Sparkles,
    color: 'text-purple-500',
    bgColor: 'bg-purple-50',
  },
  {
    name: 'Holistic Care',
    description: 'Personalized holistic care addressing the root causes of health concerns for lasting wellness and vitality.',
    icon: Heart,
    color: 'text-red-500',
    bgColor: 'bg-red-50',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer a range of evidence-based treatments designed to address your unique needs, 
            blending ancient wisdom with cutting-edge technology for optimal results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-16 h-16 ${service.bgColor} ${service.color} rounded-xl flex items-center justify-center mb-6`}>
                <service.icon className="w-8 h-8" />
              </div>
              
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                {service.name}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6"
              >
                <Link href={`/services/${service.name.toLowerCase().replace(/ /g, '-')}`}>
                  <button className="text-primary-600 font-medium hover:text-primary-700 transition-colors duration-200">
                    Learn More →
                  </button>
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Advanced Treatments
            </h3>
            <p className="text-gray-600 mb-6">
              Innovative therapies blending modern technology with personalized care for transformative results.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Personalized Care</h4>
                  <p className="text-sm text-gray-600">Tailored treatments for your unique needs</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Expert Practitioners</h4>
                  <p className="text-sm text-gray-600">Top-in-class wellness professionals</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Transformative Results</h4>
                  <p className="text-sm text-gray-600">Lasting wellness for mind, body, and spirit</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Evidence-Based</h4>
                  <p className="text-sm text-gray-600">Scientifically proven treatment methods</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}