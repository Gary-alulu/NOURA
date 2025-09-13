import { Shield, Star, CheckCircle } from 'lucide-react';
import { Droplets, Zap, Sparkles, Heart, Users, Award, Clock } from 'lucide-react';
import Footer from '@/components/layout/Footer';

export default function PricingPage() {
  const advancedTreatments = [
    {
      title: "IV Therapy",
      description: "Boosts energy & immunity with customized vitamin infusions",
      price: "KES 5,500",
      session: "per session",
      features: ["Energy boost", "Immune support", "Hydration therapy"]
    },
    {
      title: "Fat Freezing",
      description: "Non-invasive body contouring with permanent results",
      price: "KES 12,000",
      session: "per session",
      features: ["Non-surgical", "Permanent results", "No downtime"]
    },
    {
      title: "Skin Tightening",
      description: "Radiofrequency collagen stimulation for youthful skin",
      price: "KES 8,500",
      session: "per session",
      features: ["Collagen boost", "Non-invasive", "Immediate results"]
    }
  ];

  const therapeuticTreatments = [
    {
      title: "Physiotherapy",
      description: "Comprehensive rehabilitation for pain relief & mobility",
      price: "KES 4,000",
      session: "per session",
      features: ["Pain relief", "Mobility restoration", "Injury prevention"]
    },
    {
      title: "Chiropractic Care",
      description: "Gentle spinal adjustments for alignment & wellness",
      price: "KES 6,500",
      session: "per session",
      features: ["Spinal alignment", "Pain management", "Posture correction"]
    },
    {
      title: "Lymphatic Drainage",
      description: "Specialized massage for detoxification & immune support",
      price: "KES 5,000",
      session: "per session",
      features: ["Detoxification", "Swelling reduction", "Immune support"]
    },
    {
      title: "Wood Therapy",
      description: "Traditional body sculpting with wooden tools",
      price: "KES 4,500",
      session: "per session",
      features: ["Body sculpting", "Cellulite reduction", "Improved circulation"]
    }
  ];

  const packages = [
    {
      title: "Wellness Starter Pack",
      description: "3 Sessions - Save 10%",
      price: "KES 15,000",
      originalPrice: "KES 16,500",
      includes: ["Choose any 3 treatments", "Personalized consultation", "Progress tracking"]
    },
    {
      title: "Monthly Membership",
      description: "Unlimited wellness benefits",
      price: "KES 25,000",
      session: "per month",
      includes: ["Unlimited yoga classes", "2 therapeutic treatments", "Priority booking", "10% off additional services"]
    }
  ];

  const pricingTable = [
    { service: "IV Therapy", description: "Boosts energy & immunity", price: "KES 5,500" },
    { service: "Fat Freezing", description: "Body contouring", price: "KES 12,000" },
    { service: "Skin Tightening", description: "Collagen stimulation", price: "KES 8,500" },
    { service: "Physiotherapy", description: "Recovery support", price: "KES 4,000" },
    { service: "Chiropractic Care", description: "Spinal alignment", price: "KES 6,500" },
    { service: "Lymphatic Drainage", description: "Detox & immune support", price: "KES 5,000" },
    { service: "Wood Therapy", description: "Body sculpting", price: "KES 4,500" }
  ];

  return (
    <div className="min-h-screen bg-gradient-beige-to-offwhite">
      {/* Hero Section */}
      <section className="relative h-[60vh] bg-gradient-primary flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")'
          }}
        />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-serif text-offwhite mb-6">
            Our Pricing
          </h1>
          <p className="text-xl md:text-2xl font-sans text-offwhite/90 max-w-2xl mx-auto">
            Clear, upfront pricing for treatments that nurture your well-being. No hidden costs — just value and care.
          </p>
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

      {/* Category A - Advanced Treatments */}
      <section className="py-16 px-4 bg-sand">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif text-coffee mb-4">Advanced Treatments</h2>
            <p className="text-lg font-sans text-coffee max-w-2xl mx-auto">
              Cutting-edge therapies designed to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advancedTreatments.map((treatment, index) => (
              <div key={treatment.title} className="bg-offwhite rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="text-center mb-4">
                  <h3 className="text-2xl font-serif text-coffee mb-2">{treatment.title}</h3>
                  <p className="text-taupe font-sans text-sm mb-4">{treatment.description}</p>
                  <div className="mb-4">
                    <span className="text-3xl font-serif font-bold text-coffee">{treatment.price}</span>
                    <span className="text-taupe font-sans text-sm ml-2">{treatment.session}</span>
                  </div>
                </div>
                
                <div className="mb-6">
                  {treatment.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center mb-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      <span className="text-sm font-sans text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className="w-full bg-coffee text-offwhite py-3 rounded-lg font-sans hover:bg-coffee/90 transition-colors">
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category B - Therapeutic Treatments */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif text-coffee mb-4">Therapeutic Treatments</h2>
            <p className="text-lg font-sans text-coffee max-w-2xl mx-auto">
              Natural healing approaches for comprehensive wellness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {therapeuticTreatments.map((treatment, index) => (
              <div key={treatment.title} className="bg-offwhite rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="text-center mb-4">
                  <h3 className="text-xl font-serif text-coffee mb-2">{treatment.title}</h3>
                  <p className="text-taupe font-sans text-sm mb-4">{treatment.description}</p>
                  <div className="mb-4">
                    <span className="text-2xl font-serif font-bold text-coffee">{treatment.price}</span>
                    <span className="text-taupe font-sans text-sm ml-1">{treatment.session}</span>
                  </div>
                </div>
                
                <div className="mb-4">
                  {treatment.features.slice(0, 2).map((feature, idx) => (
                    <div key={idx} className="flex items-center mb-1">
                      <CheckCircle className="w-3 h-3 text-green-600 mr-1" />
                      <span className="text-xs font-sans text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className="w-full bg-coffee text-offwhite py-2 rounded-lg font-sans text-sm hover:bg-coffee/90 transition-colors">
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages & Memberships */}
      <section className="py-16 px-4 bg-sand">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif text-coffee mb-4">Packages & Memberships</h2>
            <p className="text-lg font-sans text-coffee max-w-2xl mx-auto">
              Save more with our bundled offers and monthly memberships
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {packages.map((packageItem, index) => (
              <div key={packageItem.title} className="bg-offwhite rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-serif text-coffee mb-2">{packageItem.title}</h3>
                  <p className="text-taupe font-sans mb-4">{packageItem.description}</p>
                  <div className="mb-4">
                    <span className="text-3xl font-serif font-bold text-coffee">{packageItem.price}</span>
                    {packageItem.originalPrice && (
                      <span className="text-taupe font-sans text-sm ml-2 line-through">{packageItem.originalPrice}</span>
                    )}
                    {packageItem.session && (
                      <span className="text-taupe font-sans text-sm ml-2">{packageItem.session}</span>
                    )}
                  </div>
                </div>
                
                <div className="mb-6">
                  {packageItem.includes.map((item, idx) => (
                    <div key={idx} className="flex items-center mb-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      <span className="text-sm font-sans text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
                
                <button className="w-full bg-coffee text-offwhite py-3 rounded-lg font-sans hover:bg-coffee/90 transition-colors">
                  Choose Package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Table Alternative */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif text-coffee mb-4">Quick Reference Pricing</h2>
            <p className="text-lg font-sans text-coffee">All services at a glance</p>
          </div>

          <div className="bg-offwhite rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-beige">
                  <tr>
                    <th className="px-6 py-4 text-left font-serif text-coffee">Service</th>
                    <th className="px-6 py-4 text-left font-sans text-coffee">Description</th>
                    <th className="px-6 py-4 text-left font-serif text-coffee">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand">
                  {pricingTable.map((item, index) => (
                    <tr key={index} className="hover:bg-sand/50">
                      <td className="px-6 py-4 font-serif text-coffee">{item.service}</td>
                      <td className="px-6 py-4 font-sans text-taupe text-sm">{item.description}</td>
                      <td className="px-6 py-4 font-serif font-bold text-coffee">{item.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
    </div>
  );
}
