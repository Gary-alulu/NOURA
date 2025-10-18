'use client';

import { motion } from 'framer-motion';
import { Heart, Zap, Leaf, Droplets, Snowflake, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { fetchServices, Service } from '@/lib/services';

const iconMap: Record<string, any> = {
  'Heart': Heart,
  'Zap': Zap,
  'Leaf': Leaf,
  'Droplets': Droplets,
  'Snowflake': Snowflake,
  'Sparkles': Sparkles,
};

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      console.log('Loading services...');
      const data = await fetchServices();
      console.log('Services loaded count:', data.length);
      console.log('First service:', data[0]);
      setServices(data);
    } catch (error) {
      console.error('Error loading services:', error);
    } finally {
      setLoading(false);
    }
  };

  const getServiceIcon = (serviceName: string, category?: string) => {
    const nameLower = serviceName.toLowerCase();
    const categoryLower = category?.toLowerCase() || '';
    
    // Check category first for better icon mapping
    if (categoryLower.includes('massage') || categoryLower.includes('body')) return Heart;
    if (categoryLower.includes('facial') || categoryLower.includes('skin')) return Sparkles;
    if (categoryLower.includes('waxing')) return Droplets;
    if (categoryLower.includes('nail')) return Zap;
    if (categoryLower.includes('iv') || categoryLower.includes('therapy')) return Snowflake;
    if (categoryLower.includes('spa')) return Leaf;
    if (categoryLower.includes('prp')) return Heart;
    if (categoryLower.includes('botox') || categoryLower.includes('filler')) return Sparkles;
    if (categoryLower.includes('removal')) return Zap;
    if (categoryLower.includes('weight') || categoryLower.includes('lipo')) return Droplets;
    if (categoryLower.includes('sauna')) return Snowflake;
    if (categoryLower.includes('voucher') || categoryLower.includes('gift')) return Leaf;
    
    // Fallback to service name checking
    if (nameLower.includes('massage')) return Heart;
    if (nameLower.includes('facial')) return Sparkles;
    if (nameLower.includes('therapy')) return Zap;
    if (nameLower.includes('waxing')) return Droplets;
    if (nameLower.includes('nail')) return Zap;
    if (nameLower.includes('iv') || nameLower.includes('vitamin')) return Snowflake;
    if (nameLower.includes('spa')) return Leaf;
    if (nameLower.includes('prp')) return Heart;
    if (nameLower.includes('botox') || nameLower.includes('filler')) return Sparkles;
    if (nameLower.includes('removal')) return Zap;
    if (nameLower.includes('lipo') || nameLower.includes('weight')) return Droplets;
    if (nameLower.includes('sauna')) return Snowflake;
    if (nameLower.includes('voucher')) return Leaf;
    
    return Heart; // Default icon
  };

  if (loading) {
    return (
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Treatments
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Loading our services... (Debug: Loading state)
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-lg animate-pulse">
                <div className="w-16 h-16 bg-gray-200 rounded-xl mb-6"></div>
                <div className="h-6 bg-gray-200 rounded mb-4"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Debug: Show service count
  if (services.length === 0) {
    return (
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Treatments
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              No services available at the moment. Please check back later.
            </p>
            <p className="text-sm text-red-500 mt-2">
              Debug: Services array is empty
            </p>
          </div>
        </div>
      </section>
    );
  }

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
            Our Treatments
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every treatment at Noura is designed with you in mind—combining professional expertise, gentle care, and attention to detail to leave you looking and feeling your very best.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 6).map((service, index) => {
            const ServiceIcon = getServiceIcon(service.name, service.category);
            return (
              <motion.div
                key={service._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-coffee-50 text-coffee-600 rounded-xl flex items-center justify-center mb-6">
                  <ServiceIcon className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {service.name}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-2">
                  {service.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-bold text-coffee-600">
                    KES {service.price.toLocaleString()}
                  </span>
                  <span className="text-sm text-gray-500">
                    {service.duration} min
                  </span>
                </div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-6"
                >
                  <Link href="/services">
                    <button className="bg-gradient-to-r from-coffee to-coffee-600 text-white px-6 py-3 rounded-full font-semibold hover:from-coffee-600 hover:to-coffee-700 transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-white/20">
                      Learn More →
                    </button>
                  </Link>
                </motion.div>
              </motion.div>
            );
          })}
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
              Complete Wellness Experience
            </h3>
            <p className="text-gray-600 mb-6">
              From relaxing massages to advanced aesthetic treatments, we offer a comprehensive range of services designed to enhance your natural beauty and wellbeing.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-coffee-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">PRP Treatments</h4>
                  <p className="text-sm text-gray-600">Platelet-rich plasma therapy for rejuvenation and healing</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-coffee-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">IV Therapy</h4>
                  <p className="text-sm text-gray-600">Customized IV drips for energy, beauty, and wellness</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-coffee-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Advanced Aesthetics</h4>
                  <p className="text-sm text-gray-600">Botox, fillers, and specialized facial treatments</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-coffee-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Medical Treatments</h4>
                  <p className="text-sm text-gray-600">Professional medical spa services with expert care</p>
                </div>
              </div>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8"
            >
              <Link href="/services">
                <button className="bg-gradient-to-r from-coffee to-coffee-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-coffee-600 hover:to-coffee-700 transition-all duration-300 shadow-2xl hover:shadow-3xl border-2 border-white/30 transform hover:-translate-y-1">
                  View All Services
                </button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
