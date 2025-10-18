'use client';

import { Shield, Star, CheckCircle, Crown, Award } from 'lucide-react';
import { Droplets, Zap, Sparkles, Heart, Users, Clock } from 'lucide-react';
import Footer from '@/components/layout/Footer';
import { useState, useEffect } from 'react';
import { fetchServices, groupServicesByCategory, Service } from '@/lib/services';
import BookingModal from '@/components/booking/BookingModal';

export default function PricingPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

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
  // Group services by category using comprehensive service data
  const categories = groupServicesByCategory(services);
  
  // Define category groups for better organization
  const massageBodyTreatments = categories.filter(cat => 
    ['Massage', 'Body Treatments', 'Body Contouring'].includes(cat.name) || 
    cat.name.toLowerCase().includes('massage') || 
    cat.name.toLowerCase().includes('body')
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
      _id: "1",
      name: "IV Therapy - Energy Boost",
      description: "Boosts energy & immunity with customized vitamin infusions",
      price: 5500,
      duration: 45,
      category: "IV Therapy",
      features: ["Energy boost", "Immune support", "Hydration therapy"]
    },
    {
      _id: "2",
      name: "Fat Freezing - Cryolipolysis",
      description: "Non-invasive body contouring with permanent results",
      price: 12000,
      duration: 60,
      category: "Advanced Aesthetics",
      features: ["Non-surgical", "Permanent results", "No downtime"]
    },
    {
      _id: "3",
      name: "Skin Tightening - Radiofrequency",
      description: "Radiofrequency collagen stimulation for youthful skin",
      price: 8500,
      duration: 45,
      category: "Advanced Aesthetics",
      features: ["Collagen boost", "Non-invasive", "Immediate results"]
    },
    {
      _id: "4",
      name: "PRP Face Treatment",
      description: "Platelet-rich plasma therapy for skin rejuvenation",
      price: 15000,
      duration: 90,
      category: "PRP Treatments",
      features: ["Natural healing", "Collagen stimulation", "Long-lasting results"]
    },
    {
      _id: "5",
      name: "Hydrafacial Deluxe",
      description: "Advanced facial with deep cleansing and hydration",
      price: 12000,
      duration: 75,
      category: "Facials",
      features: ["Deep cleansing", "Hydration", "Anti-aging"]
    },
    {
      _id: "6",
      name: "Swedish Massage",
      description: "Relaxing full-body massage with therapeutic oils",
      price: 6000,
      duration: 60,
      category: "Massage",
      features: ["Stress relief", "Muscle relaxation", "Improved circulation"]
    }
  ];

  // Use dynamic data if available, otherwise use fallback data
  const hasServices = services.length > 0;
  
  // Fallback massage services if no massage services found
  const fallbackMassageServices = [
    {
      _id: "massage-1",
      name: "Swedish Massage",
      description: "Relaxing full-body massage with therapeutic oils",
      price: 6000,
      duration: 60,
      category: "Massage"
    },
    {
      _id: "massage-2", 
      name: "Deep Tissue Massage",
      description: "Therapeutic massage targeting deep muscle tension",
      price: 7500,
      duration: 90,
      category: "Massage"
    },
    {
      _id: "massage-3",
      name: "Lymphatic Drainage",
      description: "Therapeutic lymphatic drainage massage",
      price: 8000,
      duration: 60,
      category: "Massage"
    },
    {
      _id: "massage-4",
      name: "Wood Therapy",
      description: "Natural wood therapy for body contouring",
      price: 12000,
      duration: 75,
      category: "Body Contouring"
    }
  ];
  
  // Get featured services from different categories
  const getFeaturedServices = () => {
    const featured = [];
    
    // Prioritize premium categories first
    const premiumCategories = [...advancedMedical, ...ivTherapy, ...facialSkincare];
    const standardCategories = [...massageBodyTreatments, ...spaWellness, ...beautyServices];
    
    // Add services from premium categories
    premiumCategories.forEach(category => {
      if (featured.length < 6) {
        const servicesFromCategory = category.services.slice(0, 2);
        featured.push(...servicesFromCategory);
      }
    });
    
    // Add services from standard categories if needed
    if (featured.length < 6) {
      standardCategories.forEach(category => {
        if (featured.length < 6) {
          const servicesFromCategory = category.services.slice(0, 1);
          featured.push(...servicesFromCategory);
        }
      });
    }
    
    return featured.slice(0, 6);
  };
  
  const featuredServices = hasServices ? getFeaturedServices() : fallbackAdvancedTreatments.slice(0, 6);

  const packages = [
    {
      title: "Wellness Starter",
      price: "KES 15,000",
      period: "month",
      description: "Perfect for beginners",
      features: [
        "2 IV Therapy sessions",
        "1 Massage session",
        "Consultation included",
        "10% off additional services"
      ],
      popular: false
    },
    {
      title: "Transformation Package",
      price: "KES 35,000",
      period: "month",
      description: "Most popular choice",
      features: [
        "4 IV Therapy sessions",
        "2 Massage sessions",
        "1 Advanced facial",
        "15% off additional services",
        "Priority booking"
      ],
      popular: true
    },
    {
      title: "Elite Wellness",
      price: "KES 65,000",
      period: "month",
      description: "Complete wellness experience",
      features: [
        "Unlimited IV Therapy",
        "4 Massage sessions",
        "2 Advanced treatments",
        "20% off additional services",
        "Priority booking",
        "Personal wellness coach"
      ],
      popular: false
    },
    {
      title: "Aesthetic Package",
      price: "KES 45,000",
      period: "month",
      description: "Advanced beauty treatments",
      features: [
        "2 PRP treatments",
        "1 Hydrafacial",
        "1 Skin tightening session",
        "15% off additional services",
        "Priority booking"
      ],
      popular: false
    },
    {
      title: "Aesthetic Package",
      price: "KES 45,000",
      period: "month",
      description: "Advanced beauty treatments",
      features: [
        "2 PRP treatments",
        "1 Hydrafacial",
        "1 Skin tightening session",
        "15% off additional services",
        "Priority booking"
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-beige-to-offwhite">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-sand to-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-coffee mb-6">
              Our Pricing
            </h1>
            <p className="text-xl text-taupe max-w-3xl mx-auto mb-8">
              Experience premium wellness services at competitive prices. We offer transparent pricing with no hidden fees.
            </p>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg font-sans text-coffee leading-relaxed">
            At Noura Aesthetic Studio, we believe in transparency. Each treatment is priced to ensure accessibility 
            while maintaining the highest standards of service and care.
          </p>
        </div>
      </section>

      {/* Advanced Medical Aesthetics */}
      <section className="py-16 px-4 bg-offwhite">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif text-coffee mb-4">Advanced Medical Aesthetics</h2>
            <p className="text-lg font-sans text-coffee max-w-2xl mx-auto">
              Cutting-edge therapies designed to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advancedMedical.map((category) => (
              <div key={category.name} className="bg-offwhite rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-serif text-coffee">{category.name}</h3>
                  <Award className="w-6 h-6 text-coffee" />
                </div>
                <p className="text-taupe font-sans text-sm mb-4">{category.description || 'Advanced treatments for optimal results'}</p>
                <div className="space-y-3 mb-6">
                  {category.services.slice(0, 3).map((service) => (
                    <div key={service._id} className="flex justify-between items-center">
                      <span className="text-sm text-coffee">{service.name}</span>
                      <span className="text-sm font-semibold text-coffee">KES {service.price.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                {category.services.length > 3 && (
                  <p className="text-sm text-taupe mb-4">+{category.services.length - 3} more treatments</p>
                )}
                <button className="w-full bg-gradient-to-r from-coffee to-coffee/90 text-offwhite py-2 px-4 rounded-lg font-sans hover:from-coffee/90 hover:to-coffee transition-all duration-300 shadow-lg hover:shadow-xl">
                  View All {category.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Massage & Body Treatments */}
      <section className="py-16 px-4 bg-sand">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif text-coffee mb-4">Massage & Body Treatments</h2>
            <p className="text-lg font-sans text-coffee max-w-2xl mx-auto">
              Relaxing and therapeutic bodywork for comprehensive wellness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(massageBodyTreatments.length > 0 ? massageBodyTreatments : [{
              name: "Massage & Body Treatments",
              services: fallbackMassageServices,
              description: "Relaxing and therapeutic treatments for your body"
            }]).map((category) => (
              <div key={category.name} className="bg-offwhite rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-serif text-coffee">{category.name}</h3>
                  <Star className="w-6 h-6 text-coffee" />
                </div>
                <p className="text-taupe font-sans text-sm mb-4">{category.description || 'Relaxing treatments for optimal wellness'}</p>
                <div className="space-y-3 mb-6">
                  {category.services.slice(0, 3).map((service) => (
                    <div key={service._id} className="flex justify-between items-center">
                      <span className="text-sm text-coffee">{service.name}</span>
                      <span className="text-sm font-semibold text-coffee">KES {service.price.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                {category.services.length > 3 && (
                  <p className="text-sm text-taupe mb-4">+{category.services.length - 3} more treatments</p>
                )}
                <button className="w-full bg-gradient-to-r from-coffee to-coffee/90 text-offwhite py-2 px-4 rounded-lg font-sans hover:from-coffee/90 hover:to-coffee transition-all duration-300 shadow-lg hover:shadow-xl">
                  View All {category.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Monthly Packages */}
      <section className="py-16 bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-coffee mb-4">Premium Monthly Packages</h2>
            <p className="text-xl text-taupe">Exclusive wellness packages designed for your monthly routine</p>
            <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-coffee to-coffee/80 text-white px-6 py-3 rounded-full mt-6">
              <Award className="w-5 h-5" />
              <span className="font-semibold text-lg">Wellness Packages</span>
              <Award className="w-5 h-5" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {packages.slice(0, 4).map((packageItem, index) => (
              <div key={packageItem.title} className={`bg-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden ${packageItem.popular ? 'ring-4 ring-coffee scale-105' : 'border-2 border-sand hover:border-coffee'}`}>
                {packageItem.popular && (
                  <div className="bg-gradient-to-r from-coffee to-coffee/90 text-offwhite text-center py-3 px-4 text-sm font-bold">
                    MOST POPULAR ✨
                  </div>
                )}
                
                <div className="p-8">
                  <div className="text-center mb-8">
                    <div className="flex justify-center items-center gap-3 mb-4">
                      <h3 className="text-2xl font-serif text-coffee font-bold">{packageItem.title}</h3>
                      {packageItem.title.includes('Elite') && <Crown className="w-7 h-7 text-coffee" />}
                      {packageItem.title.includes('Aesthetic') && <Award className="w-7 h-7 text-coffee" />}
                    </div>
                    <p className="text-taupe font-sans text-base mb-6 leading-relaxed">{packageItem.description}</p>
                    <div className="mb-6">
                      <span className="text-4xl font-serif font-bold text-coffee">{packageItem.price}</span>
                      <span className="text-lg text-taupe font-sans ml-2">/{packageItem.period}</span>
                      {packageItem.originalPrice && (
                        <span className="text-taupe font-sans text-sm ml-2 line-through block mt-1">{packageItem.originalPrice}</span>
                      )}
                      {packageItem.session && (
                        <span className="text-taupe font-sans text-sm ml-2 block mt-1">{packageItem.session}</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="mb-8">
                    {packageItem.features.map((item, idx) => (
                      <div key={idx} className="flex items-start mb-3">
                        <CheckCircle className={`w-5 h-5 mr-3 mt-0.5 text-coffee`} />
                        <span className="text-sm font-sans text-gray-700 leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 ${packageItem.popular ? 'bg-gradient-to-r from-coffee to-coffee/90 text-offwhite hover:from-coffee/90 hover:to-coffee shadow-lg hover:shadow-xl' : 'bg-gradient-to-r from-sand to-sand/80 text-coffee hover:from-sand/90 hover:to-sand/70 shadow-lg hover:shadow-xl'}`}>
                    {packageItem.popular ? 'Get Started Now' : 'Choose Package'}
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <p className="text-lg text-taupe mb-6">Not sure which package is right for you?</p>
            <button 
              onClick={() => setIsBookingModalOpen(true)}
              className="bg-gradient-to-r from-coffee/90 to-coffee text-offwhite px-8 py-4 rounded-xl font-semibold text-lg hover:from-coffee hover:to-coffee/80 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Book a Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Quick Reference Pricing */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif text-coffee mb-4">Quick Reference Pricing</h2>
            <p className="text-lg font-sans text-coffee">All services at a glance</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-offwhite rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-coffee mb-4">IV Therapy & Wellness</h3>
              <div className="space-y-3">
                {services.filter(s => s.category === 'IV Therapy').slice(0,3).map((service) => (
                  <div key={service._id} className="flex justify-between items-center">
                    <span className="text-sm text-coffee">{service.name}</span>
                    <span className="text-sm font-semibold text-coffee">KES {service.price.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-offwhite rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-coffee mb-4">Advanced Aesthetics</h3>
              <div className="space-y-3">
                {services.filter(s => ['Fat Freezing','Skin Tightening','PRP Face Treatment','Hydrafacial Deluxe'].includes(s.name)).slice(0,3).map((service) => (
                  <div key={service._id} className="flex justify-between items-center">
                    <span className="text-sm text-coffee">{service.name}</span>
                    <span className="text-sm font-semibold text-coffee">KES {service.price.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-offwhite rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-coffee mb-4">Massage & Body</h3>
              <div className="space-y-3">
                {services.filter(s => ['Swedish Massage','Deep Tissue Massage','Lymphatic Drainage','Wood Therapy'].includes(s.name)).slice(0,3).map((service) => (
                  <div key={service._id} className="flex justify-between items-center">
                    <span className="text-sm text-coffee">{service.name}</span>
                    <span className="text-sm font-semibold text-coffee">KES {service.price.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Building Section */}
      <section className="py-16 px-4 bg-sand">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif text-coffee mb-4">Why Choose Our Wellness Services?</h2>
            <p className="text-lg font-sans text-coffee max-w-2xl mx-auto">
              Experience the difference with our premium wellness treatments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-coffee/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-coffee" />
              </div>
              <h3 className="text-xl font-serif text-coffee mb-2">Safety First</h3>
              <p className="text-coffee font-sans">All treatments performed by certified practitioners using safe, evidence-based methods</p>
            </div>

            <div className="text-center">
              <div className="bg-coffee/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-coffee" />
              </div>
              <h3 className="text-xl font-serif text-coffee mb-2">Personalized Care</h3>
              <p className="text-coffee font-sans">Every treatment tailored to your unique wellness goals and needs</p>
            </div>

            <div className="text-center">
              <div className="bg-coffee/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-coffee" />
              </div>
              <h3 className="text-xl font-serif text-coffee mb-2">Quality Assurance</h3>
              <p className="text-coffee font-sans">Highest standards of service with transparent pricing and no hidden costs</p>
            </div>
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
            Ready to transform your health? Explore our membership options or book a consultation today.
          </p>
          <button className="bg-offwhite text-coffee px-8 py-4 rounded-lg font-sans text-lg font-semibold hover:bg-offwhite/90 transition-colors">
            Explore Memberships
          </button>
        </div>
      </section>
      <Footer />
      
      {/* Booking Modal */}
      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
      />
    </div>
  );
}
