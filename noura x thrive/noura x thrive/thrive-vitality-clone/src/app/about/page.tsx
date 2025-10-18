import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { motion } from 'framer-motion';
import { Users, Award, Heart, Sparkles, MapPin, Phone } from 'lucide-react';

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
  {
    title: 'Light & Radiance',
    description: 'Inspired by the meaning of Noura - light and radiance - our mission is to illuminate your natural glow through advanced aesthetic treatments and rejuvenating therapies.',
    icon: Sparkles,
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-sage-50 to-cream-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                About Noura Aesthetic Studio
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Noura Aesthetic Studio is a modern wellness and beauty destination located in Parklands, Nairobi. 
                Inspired by the meaning of 'Noura' - light and radiance - our mission is to illuminate your natural 
                glow through advanced aesthetic treatments, rejuvenating therapies, and personalized care.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Mission Statement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                  We combine science-backed treatments with luxurious wellness experiences. Every service is thoughtfully 
                  curated to restore balance, enhance beauty and promote total wellbeing in a serene and calming environment. 
                  Whether you seek relaxation, restoration or transformation, Noura Aesthetic Studio is your premier 
                  destination for timeless beauty and wellness.
                </p>
              </div>
            </motion.div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center">
                        <feature.icon className="w-6 h-6" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Location & Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-sage-100 to-cream-100 rounded-2xl p-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Visit Us
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-primary-600" />
                      <span className="text-gray-700">Parklands, Nairobi</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-primary-600" />
                      <span className="text-gray-700">Contact us for appointments</span>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-lg text-gray-700 mb-4">
                    Ready to illuminate your natural glow?
                  </p>
                  <a
                    href="/contact"
                    className="inline-block px-8 py-3 bg-primary-600 text-white font-medium rounded-full hover:bg-primary-700 transition-colors duration-200"
                  >
                    Book Consultation
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
