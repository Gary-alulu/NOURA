'use client';

import { useState, useEffect } from 'react';
import { Droplets, Zap, Sparkles, Heart, Shield, Users, Award, Star, Crown } from 'lucide-react';
import Link from 'next/link';
import BookingForm from '@/components/booking/BookingForm';
import { fetchServices, groupServicesByCategory, Service } from '@/lib/services';
import { useRouter } from 'next/navigation';

export default function ServicesPage() {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const data = await fetchServices();
      setServices(data);
    } catch (error) {
      console.error('Error loading services:', error);
    } finally {
      setLoading(false);
    }
  };

  const router = useRouter();

  const handleBookNow = (serviceTitle: string) => {
    router.push(`/booking?service=${encodeURIComponent(serviceTitle)}`);
  };

  // Group services by category using the comprehensive service data
  const categories = groupServicesByCategory(services);
  
  // Define category groups for better organization
  const massageBodyTreatments = categories.filter(cat => 
    ['Massage', 'Body Treatments'].includes(cat.name)
  );
  
  const facialSkincare = categories.filter(cat => 
    ['Facials', 'Skincare'].includes(cat.name)
  );
  
  const advancedMedical = categories.filter(cat => 
    ['PRP Treatments', 'Advanced Aesthetics', 'Medical Treatments'].includes(cat.name)
  );
  
  const spaWellness = categories.filter(cat => 
    ['Spa Packages', 'Wellness', 'Sauna', 'Head Spa'].includes(cat.name)
  );
  
  const beautyServices = categories.filter(cat => 
    ['Waxing', 'Nails'].includes(cat.name)
  );
  
  const ivTherapy = categories.filter(cat => 
    ['IV Therapy'].includes(cat.name)
  );

  // Fallback hardcoded data if API fails
  const fallbackAdvancedTreatments = [
    {
      title: "Body Massage",
      description: "Professional massage therapies designed to relax, rejuvenate, and relieve tension from your body.",
      price: "Ksh 6000 - 10000",
      icon: Heart,
      features: ["Wood therapy (90 mins) - Ksh 7000", "Swedish (60min) - Ksh 6000", "Hot Stone (90 mins) - Ksh 8000", "Deep Tissue (90mins) - Ksh 10000", "Aromatherapy Massage (60min) - Ksh 7500", "Lymphatic drainage massage (60min) - Ksh 6000"]
    },
    {
      title: "Advanced Facials",
      description: "Cutting-edge facial treatments using modern technology for exceptional skin rejuvenation.",
      price: "Ksh 3500 - 12000",
      icon: Sparkles,
      features: ["Signature Deep cleanse facial - Ksh 3500", "Hydrafacial - Ksh 12000", "Microneedling - Ksh 7500", "Skin tag removal - Ksh 5000", "Microdermabrasion", "Chemical peel", "Oxygen facial", "LED light therapy facial"]
    },
    {
      title: "Medical Aesthetics",
      description: "Professional medical aesthetic treatments for advanced skin and body enhancement.",
      price: "Ksh 5000+",
      icon: Zap,
      features: ["PRP Treatments face", "Fillers", "Botox", "Steroid injections", "Tattoo removal", "Stretch mark removal", "PRP (Under eye, O shots, Nasal labial, Hair)", "Mesotherapy"]
    }
  ];

  const fallbackTherapeuticTreatments = [
    {
      title: "Spa Packages",
      description: "Luxurious spa experiences designed for ultimate relaxation and rejuvenation.",
      price: "Various Prices",
      icon: Heart,
      features: ["Noura Signature Glow (90min)", "Bridal Radiance Ritual (90 mins)", "Mother daughter escape", "Luminance Indulgence", "Quick Glow Ritual"]
    },
    {
      title: "Waxing Services",
      description: "Professional waxing services for smooth, hair-free skin.",
      price: "Contact for Pricing",
      icon: Shield,
      features: ["Brazilian", "Bikini line", "Full Arm", "Half leg", "Chest", "Under Arms", "Full legs", "Hollywood"]
    },
    {
      title: "Nails Bar",
      description: "Professional nail care services for beautiful hands and feet.",
      price: "Contact for Pricing",
      icon: Droplets,
      features: ["Gel manicure", "Regular pedicure"]
    },
    {
      title: "IV Therapy & Wellness",
      description: "Intravenous vitamin therapy and wellness treatments for optimal health.",
      price: "Ksh Various",
      icon: Award,
      features: ["IV drips (brightening, antiaging, detox)", "Lipo shots weight loss programs", "High dose vitamin C", "Energy boosters", "Hangover relief"]
    }
  ];

  const features = [
    {
      title: "Personalized Care",
      description: "Every treatment is tailored to your unique wellness goals and needs.",
      icon: Users
    },
    {
      title: "Evidence-Based Therapies",
      description: "We combine traditional wisdom with modern scientific research.",
      icon: Award
    },
    {
      title: "State-of-the-Art Technology",
      description: "Advanced equipment ensures safe, effective treatments.",
      icon: Zap
    },
    {
      title: "Experienced Practitioners",
      description: "Certified professionals with years of specialized training.",
      icon: Heart
    }
  ];

  const testimonials = [
    {
      name: "Sarah M.",
      quote: "The IV treatments have completely transformed my energy levels. I feel like a new person!",
      service: "IV Therapy"
    },
    {
      name: "Michael R.",
      quote: "After just a few chiropractic sessions, my chronic back pain is finally manageable. Highly recommend!",
      service: "Chiropractic Care"
    },
    {
      name: "Emma L.",
      quote: "The lymphatic drainage sessions have helped reduce my swelling significantly. The team is so caring.",
      service: "Lymphatic Drainage"
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-beige-to-offwhite">
        {/* Hero Section Skeleton */}
        <section className="relative h-[60vh] bg-gradient-primary flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
            <div className="h-16 bg-gray-200 rounded w-96 mx-auto mb-6 animate-pulse"></div>
            <div className="h-8 bg-gray-200 rounded w-full mx-auto animate-pulse"></div>
          </div>
        </section>

        {/* Loading Skeleton for Services */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="h-12 bg-gray-200 rounded w-64 mx-auto mb-8 animate-pulse"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-lg p-6 animate-pulse">
                  <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded w-48 mx-auto mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
                  <div className="h-10 bg-gray-200 rounded w-32 mx-auto"></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Use fallback data if no services loaded
  const hasServices = services.length > 0;
  const displayAdvancedTreatments = hasServices ? advancedMedical.flatMap(cat => cat.services) : fallbackAdvancedTreatments;
  const displayTherapeuticTreatments = hasServices ? [...spaWellness.flatMap(cat => cat.services), ...beautyServices.flatMap(cat => cat.services)] : fallbackTherapeuticTreatments;

  return (
    <div className="min-h-screen bg-gradient-beige-to-offwhite">
      {/* Hero Section */}
      <section className="relative h-[70vh] bg-gradient-to-br from-sand via-offwhite to-sand flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-coffee/20 via-transparent to-coffee/20"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")'
          }}
        />
        <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
          <div className="mb-6">
            <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-coffee to-coffee/80 text-white px-6 py-3 rounded-full mb-8">
              <Star className="w-5 h-5" />
              <span className="font-semibold text-lg">Premium Wellness Treatments</span>
              <Star className="w-5 h-5" />
            </div>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif text-coffee mb-8 leading-tight">
            Transformative
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-coffee to-coffee/80">
              Treatments
            </span>
          </h1>
          <p className="text-2xl md:text-3xl font-sans text-coffee/90 max-w-3xl mx-auto leading-relaxed">
            Experience the perfect blend of professional expertise, gentle care, and transformative results designed exclusively for your wellness journey.
          </p>
          <div className="mt-12">
            <button className="bg-gradient-to-r from-coffee to-coffee/90 text-offwhite px-10 py-4 rounded-2xl font-semibold text-lg hover:from-coffee/90 hover:to-coffee transition-all duration-300 shadow-2xl hover:shadow-3xl">
              Explore Our Services
            </button>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-offwhite via-sand to-offwhite">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-12">
            <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-coffee/10 to-coffee/5 text-coffee px-6 py-3 rounded-full mb-8">
              <Heart className="w-5 h-5" />
              <span className="font-semibold text-lg">Personalized Wellness Experience</span>
              <Heart className="w-5 h-5" />
            </div>
          </div>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl font-serif text-coffee mb-8 leading-tight">
              Professional Expertise
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-coffee to-coffee/80">
                Meets Gentle Care
              </span>
            </h2>
            <p className="text-xl font-sans text-coffee/90 leading-relaxed max-w-3xl mx-auto">
              Every treatment at Noura is designed with you in mind—combining professional expertise, gentle care, 
              and attention to detail to leave you looking and feeling your very best. From relaxing massages to 
              advanced aesthetic treatments, we offer a comprehensive range of services.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-coffee to-coffee/80 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif text-coffee mb-2">Certified Experts</h3>
              <p className="text-taupe text-sm">Highly trained professionals with years of experience</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-coffee to-coffee/80 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif text-coffee mb-2">Personalized Care</h3>
              <p className="text-taupe text-sm">Tailored treatments for your unique wellness goals</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-coffee to-coffee/80 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif text-coffee mb-2">Premium Experience</h3>
              <p className="text-taupe text-sm">Luxury treatments in a serene, welcoming environment</p>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Medical Treatments Section */}
      {advancedMedical.length > 0 && (
        <section className="py-20 px-4 bg-gradient-to-br from-offwhite via-sand to-offwhite">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-coffee/10 to-coffee/5 text-coffee px-6 py-3 rounded-full mb-8">
                <Award className="w-5 h-5" />
                <span className="font-semibold text-lg">Advanced Medical Aesthetics</span>
                <Award className="w-5 h-5" />
              </div>
              <h2 className="text-5xl font-serif text-coffee mb-6 leading-tight">
                Advanced Medical
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-coffee to-coffee/80">
                  Aesthetics
                </span>
              </h2>
              <p className="text-xl font-sans text-coffee/90 max-w-3xl mx-auto leading-relaxed">
                Professional medical aesthetic treatments for advanced skin and body enhancement using cutting-edge technology
              </p>
            </div>

            {advancedMedical.map((category) => (
              <div key={category.name} className="mb-20">
                <div className="flex items-center mb-12">
                  <div className="w-16 h-16 bg-gradient-to-r from-coffee to-coffee/80 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-coffee mb-2">{category.name}</h3>
                    <span className="bg-gradient-to-r from-coffee/10 to-coffee/5 text-coffee px-4 py-2 rounded-full text-sm font-semibold">
                      {category.services.length} premium services
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.services.map((service) => (
                    <div
                      key={service._id}
                      className="bg-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 border-2 border-sand hover:border-coffee group"
                    >
                      <div className="p-8">
                        <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-r from-coffee/10 to-coffee/5 rounded-2xl mb-6 group-hover:from-coffee/20 group-hover:to-coffee/10 transition-all duration-300">
                          <Heart className="w-10 h-10 text-coffee" />
                        </div>
                        <h3 className="text-2xl font-serif text-coffee mb-4 group-hover:text-coffee/80 transition-colors">{service.name}</h3>
                        <p className="text-coffee/80 font-sans mb-6 leading-relaxed text-base">{service.description}</p>
                        <div className="mb-6">
                          <span className="inline-block bg-gradient-to-r from-sand to-sand/80 text-coffee px-4 py-2 rounded-full text-sm mr-3 mb-2 font-semibold">
                            {service.duration} min
                          </span>
                          <span className="inline-block bg-gradient-to-r from-coffee to-coffee/80 text-offwhite px-4 py-2 rounded-full text-sm mr-3 mb-2 font-semibold">
                            {service.category}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xl font-sans font-bold text-coffee">
                            KES {service.price.toLocaleString()}
                          </span>
                          <button 
                            onClick={() => handleBookNow(service.name)}
                            className="bg-gradient-to-r from-coffee to-coffee/90 text-offwhite px-6 py-3 rounded-xl font-semibold hover:from-coffee/90 hover:to-coffee transition-all duration-300 shadow-lg hover:shadow-xl"
                          >
                            Book Now
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Massage & Body Treatments Section */}
      {massageBodyTreatments.length > 0 && (
        <section className="py-20 px-4 bg-gradient-to-br from-sand via-offwhite to-sand">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-coffee/10 to-coffee/5 text-coffee px-6 py-3 rounded-full mb-8">
                <Heart className="w-5 h-5" />
                <span className="font-semibold text-lg">Massage & Body Treatments</span>
                <Heart className="w-5 h-5" />
              </div>
              <h2 className="text-5xl font-serif text-coffee mb-6 leading-tight">
                Massage & Body
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-coffee to-coffee/80">
                  Treatments
                </span>
              </h2>
              <p className="text-xl font-sans text-coffee/90 max-w-3xl mx-auto leading-relaxed">
                Professional massage therapies designed to relax, rejuvenate, and relieve tension while promoting overall wellness
              </p>
            </div>

            {massageBodyTreatments.map((category) => (
              <div key={category.name} className="mb-20">
                <div className="flex items-center mb-12">
                  <div className="w-16 h-16 bg-gradient-to-r from-coffee to-coffee/80 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-coffee mb-2">{category.name}</h3>
                    <span className="bg-gradient-to-r from-coffee/10 to-coffee/5 text-coffee px-4 py-2 rounded-full text-sm font-semibold">
                      {category.services.length} premium services
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.services.map((service) => (
                    <div
                      key={service._id}
                      className="bg-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 border-2 border-sand hover:border-coffee group"
                    >
                      <div className="p-8">
                        <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-r from-coffee/10 to-coffee/5 rounded-2xl mb-6 group-hover:from-coffee/20 group-hover:to-coffee/10 transition-all duration-300">
                          <Heart className="w-10 h-10 text-coffee" />
                        </div>
                        <h3 className="text-2xl font-serif text-coffee mb-4 group-hover:text-coffee/80 transition-colors">{service.name}</h3>
                        <p className="text-coffee/80 font-sans mb-6 leading-relaxed text-base">{service.description}</p>
                        <div className="mb-6">
                          <span className="inline-block bg-gradient-to-r from-sand to-sand/80 text-coffee px-4 py-2 rounded-full text-sm mr-3 mb-2 font-semibold">
                            {service.duration} min
                          </span>
                          <span className="inline-block bg-gradient-to-r from-coffee to-coffee/80 text-offwhite px-4 py-2 rounded-full text-sm mr-3 mb-2 font-semibold">
                            {service.category}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xl font-sans font-bold text-coffee">
                            KES {service.price.toLocaleString()}
                          </span>
                          <button 
                            onClick={() => handleBookNow(service.name)}
                            className="bg-gradient-to-r from-coffee to-coffee/90 text-offwhite px-6 py-3 rounded-xl font-semibold hover:from-coffee/90 hover:to-coffee transition-all duration-300 shadow-lg hover:shadow-xl"
                          >
                            Book Now
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Facials & Skincare Section */}
      {facialSkincare.length > 0 && (
        <section className="py-16 px-4 bg-sand">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif text-coffee mb-4">Facials & Skincare</h2>
              <p className="text-lg font-sans text-coffee max-w-2xl mx-auto">
                Cutting-edge facial treatments using modern technology for exceptional skin rejuvenation
              </p>
            </div>

            {facialSkincare.map((category) => (
              <div key={category.name} className="mb-16">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-coffee to-coffee/80 rounded-xl flex items-center justify-center mr-4">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-coffee">{category.name}</h3>
                  <span className="ml-4 bg-coffee/10 text-coffee px-3 py-1 rounded-full text-sm font-semibold">
                    {category.services.length} services
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.services.map((service) => (
                    <div
                      key={service._id}
                      className="bg-offwhite rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                    >
                      <div className="flex items-center justify-center w-16 h-16 bg-beige rounded-full mb-4">
                        <Sparkles className="w-8 h-8 text-coffee" />
                      </div>
                      <h3 className="text-2xl font-serif text-coffee mb-3">{service.name}</h3>
                      <p className="text-coffee font-sans mb-4 leading-relaxed">{service.description}</p>
                      <div className="mb-4">
                        <span className="inline-block bg-sand text-coffee px-3 py-1 rounded-full text-sm mr-2 mb-2">
                          {service.duration} min
                        </span>
                        <span className="inline-block bg-coffee text-offwhite px-3 py-1 rounded-full text-sm mr-2 mb-2">
                          {service.category}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-sans font-semibold text-coffee">
                          KES {service.price.toLocaleString()}
                        </span>
                        <button 
                          onClick={() => handleBookNow(service.name)}
                          className="bg-coffee text-offwhite px-6 py-2 rounded-lg font-sans hover:bg-coffee/90 transition-colors"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* IV Therapy Section */}
      {ivTherapy.length > 0 && (
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-coffee to-coffee/80 text-white px-4 py-2 rounded-full mb-4">
                <Crown className="w-4 h-4" />
                <span className="font-semibold">Premium Wellness</span>
                <Crown className="w-4 h-4" />
              </div>
              <h2 className="text-4xl font-serif text-coffee mb-4">IV Therapy & Wellness</h2>
              <p className="text-lg font-sans text-coffee max-w-2xl mx-auto">
                Intravenous vitamin therapy and wellness treatments for optimal health and vitality
              </p>
            </div>

            {ivTherapy.map((category) => (
              <div key={category.name} className="mb-16">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-coffee to-coffee/80 rounded-xl flex items-center justify-center mr-4">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-coffee">{category.name}</h3>
                  <span className="ml-4 bg-coffee/10 text-coffee px-3 py-1 rounded-full text-sm font-semibold">
                    {category.services.length} services
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.services.map((service) => (
                    <div
                      key={service._id}
                      className="bg-offwhite rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                    >
                      <div className="flex items-center justify-center w-16 h-16 bg-beige rounded-full mb-4">
                        <Award className="w-8 h-8 text-coffee" />
                      </div>
                      <h3 className="text-2xl font-serif text-coffee mb-3">{service.name}</h3>
                      <p className="text-coffee font-sans mb-4 leading-relaxed">{service.description}</p>
                      <div className="mb-4">
                        <span className="inline-block bg-sand text-coffee px-3 py-1 rounded-full text-sm mr-2 mb-2">
                          {service.duration} min
                        </span>
                        <span className="inline-block bg-coffee text-offwhite px-3 py-1 rounded-full text-sm mr-2 mb-2">
                          {service.category}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-sans font-semibold text-coffee">
                          KES {service.price.toLocaleString()}
                        </span>
                        <button 
                          onClick={() => handleBookNow(service.name)}
                          className="bg-coffee text-offwhite px-6 py-2 rounded-lg font-sans hover:bg-coffee/90 transition-colors"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Spa & Wellness Services Section */}
      {spaWellness.length > 0 && (
        <section className="py-16 px-4 bg-sand">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif text-coffee mb-4">Spa & Wellness Services</h2>
              <p className="text-lg font-sans text-coffee max-w-2xl mx-auto">
                Luxurious spa experiences and wellness treatments for ultimate relaxation
              </p>
            </div>

            {spaWellness.map((category) => (
              <div key={category.name} className="mb-16">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-coffee to-coffee/80 rounded-xl flex items-center justify-center mr-4">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-coffee">{category.name}</h3>
                  <span className="ml-4 bg-coffee/10 text-coffee px-3 py-1 rounded-full text-sm font-semibold">
                    {category.services.length} services
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.services.map((service) => (
                    <div
                      key={service._id}
                      className="bg-offwhite rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                    >
                      <div className="flex items-center justify-center w-16 h-16 bg-beige rounded-full mb-4">
                        <Star className="w-8 h-8 text-coffee" />
                      </div>
                      <h3 className="text-2xl font-serif text-coffee mb-3">{service.name}</h3>
                      <p className="text-coffee font-sans mb-4 leading-relaxed">{service.description}</p>
                      <div className="mb-4">
                        <span className="inline-block bg-sand text-coffee px-3 py-1 rounded-full text-sm mr-2 mb-2">
                          {service.duration} min
                        </span>
                        <span className="inline-block bg-coffee text-offwhite px-3 py-1 rounded-full text-sm mr-2 mb-2">
                          {service.category}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-sans font-semibold text-coffee">
                          KES {service.price.toLocaleString()}
                        </span>
                        <button 
                          onClick={() => handleBookNow(service.name)}
                          className="bg-coffee text-offwhite px-6 py-2 rounded-lg font-sans hover:bg-coffee/90 transition-colors"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Beauty Services Section */}
      {beautyServices.length > 0 && (
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif text-coffee mb-4">Beauty Services</h2>
              <p className="text-lg font-sans text-coffee max-w-2xl mx-auto">
                Professional beauty services including waxing and nail care
              </p>
            </div>

            {beautyServices.map((category) => (
              <div key={category.name} className="mb-16">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-coffee to-coffee/80 rounded-xl flex items-center justify-center mr-4">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-coffee">{category.name}</h3>
                  <span className="ml-4 bg-coffee/10 text-coffee px-3 py-1 rounded-full text-sm font-semibold">
                    {category.services.length} services
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.services.map((service) => (
                    <div
                      key={service._id}
                      className="bg-offwhite rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                    >
                      <div className="flex items-center justify-center w-16 h-16 bg-beige rounded-full mb-4">
                        <Shield className="w-8 h-8 text-coffee" />
                      </div>
                      <h3 className="text-2xl font-serif text-coffee mb-3">{service.name}</h3>
                      <p className="text-coffee font-sans mb-4 leading-relaxed">{service.description}</p>
                      <div className="mb-4">
                        <span className="inline-block bg-sand text-coffee px-3 py-1 rounded-full text-sm mr-2 mb-2">
                          {service.duration} min
                        </span>
                        <span className="inline-block bg-coffee text-offwhite px-3 py-1 rounded-full text-sm mr-2 mb-2">
                          {service.category}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-sans font-semibold text-coffee">
                          KES {service.price.toLocaleString()}
                        </span>
                        <button 
                          onClick={() => handleBookNow(service.name)}
                          className="bg-coffee text-offwhite px-6 py-2 rounded-lg font-sans hover:bg-coffee/90 transition-colors"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-16 px-4 bg-sand">
        <div className="max-w-7xl mx-auto">
          <div>
            <h2 className="text-4xl font-serif text-coffee mb-4">Why Choose Us</h2>
            <p className="text-lg font-sans text-coffee max-w-2xl mx-auto">
              Experience the difference with our holistic approach to wellness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={feature.title} className="text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-beige rounded-full mb-4 mx-auto">
                  <feature.icon className="w-8 h-8 text-coffee" />
                </div>
                <h3 className="text-xl font-serif text-coffee mb-3">{feature.title}</h3>
                <p className="text-coffee font-sans text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif text-coffee mb-4">Client Success Stories</h2>
            <p className="text-lg font-sans text-coffee max-w-2xl mx-auto">
              Real experiences from our valued clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="bg-offwhite rounded-lg shadow-lg p-6"
              >
                <div className="mb-4">
                  <div className="flex text-coffee mb-2">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-coffee font-serif text-lg italic mb-4">&quot;{testimonial.quote}&quot;</p>
                </div>
                <div className="border-t pt-4 border-coffee/20">
                  <p className="font-serif text-coffee font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-coffee font-sans">{testimonial.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-4 bg-gradient-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-offwhite mb-6">
            Invest in Your Well-Being Today
          </h2>
          <p className="text-xl font-sans text-offwhite/90 mb-8 max-w-2xl mx-auto">
            Take the first step towards optimal health and vitality. Our experienced team is here to guide you.
          </p>
          <Link href="/booking">
            <button className="bg-offwhite text-coffee px-8 py-4 rounded-lg font-sans text-lg font-semibold hover:bg-offwhite/90 transition-colors">
              Book Your Session
            </button>
          </Link>
        </div>
      </section>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-serif text-coffee">Book Your Appointment</h2>
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="text-coffee/50 hover:text-coffee text-2xl font-bold"
                >
                  ×
                </button>
              </div>
              <BookingForm 
                service={selectedService} 
                onClose={() => setShowBookingModal(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
