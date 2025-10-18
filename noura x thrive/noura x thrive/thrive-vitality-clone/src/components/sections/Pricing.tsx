'use client';

import { motion } from 'framer-motion';
import { Heart, Zap, Leaf, Droplets, Snowflake, Sparkles, Star, Award, Crown, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { fetchServices, groupServicesByCategory, Service, ServiceCategory } from '@/lib/services';

export default function Pricing() {
  const [services, setServices] = useState<Service[]>([]);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      // Since we're using hardcoded mainPackages, we don't need to fetch services
      // This prevents the API fetch error
      setServices([]);
      setCategories([]);
    } catch (error) {
      console.error('Error loading services:', error);
    } finally {
      setLoading(false);
    }
  };

  // Define the 3 main pricing packages
  const mainPackages = [
    {
      _id: "wellness-starter",
      name: "Wellness Starter",
      description: "Perfect for beginners looking to start their wellness journey",
      price: 15000,
      duration: 60,
      category: "Package",
      features: ["2 IV Therapy sessions", "1 Massage session", "Consultation included", "10% off additional services"],
      popular: false
    },
    {
      _id: "transformation-package",
      name: "Transformation Package",
      description: "Most popular choice for comprehensive wellness",
      price: 35000,
      duration: 90,
      category: "Package",
      features: ["4 IV Therapy sessions", "2 Massage sessions", "1 Advanced facial", "15% off additional services", "Priority booking"],
      popular: true
    },
    {
      _id: "elite-wellness",
      name: "Elite Wellness",
      description: "Complete wellness experience with premium services",
      price: 65000,
      duration: 120,
      category: "Package",
      features: ["Unlimited IV Therapy", "4 Massage sessions", "2 Advanced treatments", "20% off additional services", "Priority booking", "Personal wellness coach"],
      popular: false
    }
  ];
  if (loading) {
    return (
      <section id="pricing" className="py-20 bg-gradient-to-br from-offwhite via-sand to-offwhite">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="h-12 bg-gray-200 rounded w-80 mx-auto mb-6 animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded w-96 mx-auto mb-8 animate-pulse"></div>
            <div className="h-8 bg-gray-200 rounded w-64 mx-auto animate-pulse"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-lg animate-pulse border-2 border-gray-100">
                <div className="h-4 bg-gray-200 rounded w-24 mx-auto mb-6"></div>
                <div className="h-8 bg-gray-200 rounded w-48 mx-auto mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-64 mx-auto mb-6"></div>
                <div className="h-10 bg-gray-200 rounded w-32 mx-auto mb-8"></div>
                <div className="space-y-3 mb-8">
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
                <div className="h-12 bg-gray-200 rounded w-full"></div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <div className="h-6 bg-gray-200 rounded w-64 mx-auto mb-6"></div>
            <div className="h-12 bg-gray-200 rounded w-48 mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-offwhite via-sand to-offwhite">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-coffee mb-4">Our Wellness Packages</h2>
          <p className="text-xl text-taupe mb-8">Choose the perfect package for your wellness journey</p>
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-coffee to-coffee/80 text-white px-6 py-3 rounded-full">
            <Crown className="w-5 h-5" />
            <span className="font-semibold text-lg">Premium Wellness Packages</span>
            <Crown className="w-5 h-5" />
          </div>
        </div>
        
        {/* Main Pricing Packages - Only 3 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {mainPackages.map((packageItem, index) => (
            <div key={packageItem._id} className={`rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 ${index === 1 ? 'bg-gradient-to-br from-coffee to-coffee/90 text-offwhite scale-105 ring-4 ring-sand' : 'bg-white border-2 border-sand hover:border-coffee'}`}>
              {packageItem.popular && (
                <div className="text-center mb-6">
                  <span className="bg-gradient-to-r from-sand to-sand/80 text-coffee px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    MOST POPULAR
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className={`text-3xl font-bold mb-3 ${index === 1 ? 'text-sand' : 'text-coffee'}`}>
                  {packageItem.name}
                </h3>
                <p className={`text-lg mb-4 ${index === 1 ? 'text-offwhite/90' : 'text-taupe'}`}>
                  {packageItem.description}
                </p>
                <div className="mb-6">
                  <span className={`text-4xl font-bold ${index === 1 ? 'text-offwhite' : 'text-coffee'}`}>
                    KES {packageItem.price.toLocaleString()}
                  </span>
                  <span className={`text-lg ${index === 1 ? 'text-offwhite/80' : 'text-taupe'}`}>/month</span>
                </div>
              </div>
              
              <ul className={`space-y-3 mb-8 ${index === 1 ? 'text-offwhite' : 'text-taupe'}`}>
                {packageItem.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <CheckCircle className={`w-5 h-5 mr-3 ${index === 1 ? 'text-sand' : 'text-green-600'}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link href="/pricing">
                <button className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${index === 1 ? 'bg-sand text-coffee hover:bg-sand/90 shadow-lg' : 'bg-coffee text-offwhite hover:bg-coffee/90 shadow-lg hover:shadow-xl'}`}>
                  {index === 0 ? 'Get Started' : index === 1 ? 'Choose Package' : 'Go Premium'}
                </button>
              </Link>
            </div>
          ))}
        </div>
        
        {/* CTA Section */}
        <div className="text-center mt-16">
          <p className="text-lg text-taupe mb-6">Looking for individual services instead?</p>
          <Link href="/pricing">
            <button className="bg-gradient-to-r from-coffee to-coffee/80 text-offwhite px-8 py-4 rounded-xl font-semibold text-lg hover:from-coffee/90 hover:to-coffee/70 transition-all duration-300 shadow-lg hover:shadow-xl">
              View All Prices →
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}