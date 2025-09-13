import { Droplets, Zap, Sparkles, Heart, Shield, Users, Award, Clock } from 'lucide-react';
import Footer from '@/components/layout/Footer';

export default function ServicesPage() {
  const advancedTreatments = [
    {
      title: "IV Treatments",
      description: "Revitalize your body with customized vitamin and mineral infusions designed to boost energy, immunity, and overall wellness.",
      price: "From $150",
      icon: Droplets,
      features: ["Energy Boost", "Immune Support", "Hydration Therapy"]
    },
    {
      title: "Fat Freezing",
      description: "Non-invasive body contouring that targets stubborn fat cells using advanced cooling technology for natural-looking results.",
      price: "From $300",
      icon: Zap,
      features: ["Non-Surgical", "Permanent Results", "No Downtime"]
    },
    {
      title: "Skin Tightening",
      description: "Advanced radiofrequency treatments that stimulate collagen production for firmer, more youthful-looking skin.",
      price: "From $200",
      icon: Sparkles,
      features: ["Collagen Boost", "Non-Invasive", "Immediate Results"]
    }
  ];

  const therapeuticTreatments = [
    {
      title: "Physiotherapy",
      description: "Comprehensive rehabilitation programs combining manual therapy, exercise prescription, and pain management techniques.",
      price: "From $120",
      icon: Heart,
      features: ["Pain Relief", "Mobility Restoration", "Injury Prevention"]
    },
    {
      title: "Chiropractic Care",
      description: "Gentle spinal adjustments and manipulative therapy to restore proper alignment and improve nervous system function.",
      price: "From $100",
      icon: Shield,
      features: ["Spinal Alignment", "Pain Management", "Posture Correction"]
    },
    {
      title: "Lymphatic Drainage",
      description: "Specialized massage technique that promotes lymph flow, reduces swelling, and supports immune system function.",
      price: "From $90",
      icon: Droplets,
      features: ["Detoxification", "Swelling Reduction", "Immune Support"]
    },
    {
      title: "Wood Therapy",
      description: "Traditional therapeutic technique using wooden tools to sculpt the body, reduce cellulite, and improve circulation.",
      price: "From $85",
      icon: Award,
      features: ["Body Sculpting", "Cellulite Reduction", "Improved Circulation"]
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

  return (
    <div className="min-h-screen bg-gradient-beige-to-offwhite">
      {/* Hero Section */}
      <section className="relative h-[60vh] bg-gradient-primary flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")'
          }}
        />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-serif text-offwhite mb-6">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl font-sans text-offwhite/90 max-w-2xl mx-auto">
            Personalized treatments designed to restore balance, enhance vitality, and support your holistic well-being.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div>
            <h2 className="text-4xl font-serif text-coffee mb-6">
              Your Wellness Journey Starts Here
            </h2>
            <p className="text-lg font-sans text-coffee leading-relaxed">
              We believe wellness is a journey. Our services are crafted to align your body, mind, and spirit 
              through evidence-based therapies and personalized care. Each treatment is designed with your 
              unique wellness goals in mind, ensuring optimal results and lasting transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Advanced Treatments Section */}
      <section className="py-16 px-4 bg-sand">
        <div className="max-w-7xl mx-auto">
          <div>
            <h2 className="text-4xl font-serif text-coffee mb-4">Advanced Treatments</h2>
            <p className="text-lg font-sans text-coffee max-w-2xl mx-auto">
              Cutting-edge therapies designed to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advancedTreatments.map((service, index) => (
              <div
                key={service.title}
                className="bg-offwhite rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-beige rounded-full mb-4">
                  <service.icon className="w-8 h-8 text-coffee" />
                </div>
                <h3 className="text-2xl font-serif text-coffee mb-3">{service.title}</h3>
                <p className="text-coffee font-sans mb-4 leading-relaxed">{service.description}</p>
                <div className="mb-4">
                  {service.features.map((feature, idx) => (
                    <span key={idx} className="inline-block bg-sand text-coffee px-3 py-1 rounded-full text-sm mr-2 mb-2">
                      {feature}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-sans font-semibold text-coffee">{service.price}</span>
                  <button className="bg-coffee text-offwhite px-6 py-2 rounded-lg font-sans hover:bg-coffee/90 transition-colors">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Therapeutic Treatments Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div>
            <h2 className="text-4xl font-serif text-coffee mb-4">Therapeutic Treatments</h2>
            <p className="text-lg font-sans text-coffee max-w-2xl mx-auto">
              Natural healing approaches for comprehensive wellness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {therapeuticTreatments.map((service, index) => (
              <div
                key={service.title}
                className="bg-offwhite rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-beige rounded-full mb-4">
                  <service.icon className="w-8 h-8 text-coffee" />
                </div>
                <h3 className="text-xl font-serif text-coffee mb-3">{service.title}</h3>
                <p className="text-coffee font-sans mb-4 text-sm leading-relaxed">{service.description}</p>
                <div className="mb-4">
                  {service.features.slice(0, 2).map((feature, idx) => (
                    <span key={idx} className="inline-block bg-sand text-coffee px-2 py-1 rounded-full text-xs mr-1 mb-1">
                      {feature}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-sans font-semibold text-coffee">{service.price}</span>
                  <button className="bg-coffee text-offwhite px-4 py-2 rounded-lg font-sans text-sm hover:bg-coffee/90 transition-colors">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
          <button className="bg-offwhite text-coffee px-8 py-4 rounded-lg font-sans text-lg font-semibold hover:bg-offwhite/90 transition-colors">
            Book Your Session
          </button>
        </div>
      </section>
      <Footer />
    </div>
  );
}
