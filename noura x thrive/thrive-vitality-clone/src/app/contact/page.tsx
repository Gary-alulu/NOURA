'use client';

import Footer from '@/components/layout/Footer';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission logic
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-beige">
      {/* Hero Section */}
      <section className="relative bg-gradient-primary text-offwhite py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-lg md:text-xl opacity-90">
              Begin your journey to optimal wellness by reaching out to our team of expert
              practitioners. We're here to guide you every step of the way.
            </p>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-700 via-amber-900 to-stone-900 opacity-20"></div>
          <div className="absolute -top-1/2 -left-1/4 w-96 h-96 bg-amber-700 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute -bottom-1/2 -right-1/4 w-96 h-96 bg-amber-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 bg-offwhite">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-coffee mb-4">Get In Touch</h2>
                  <p className="text-coffee mb-6">
                    We believe in creating personalized wellness experiences. Reach out and let's
                    discuss how we can support your health and vitality goals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-coffee mb-4">We&apos;re Here For You</h2>
            <p className="text-lg text-coffee max-w-2xl mx-auto">
              Have questions about our services or want to book an appointment? Our
              dedicated team is ready to assist you with personalized care focused on your unique wellness
              journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <div className="bg-offwhite rounded-lg shadow-xl p-8 transform hover:scale-[1.02] transition-transform duration-300">
              <h3 className="text-2xl font-bold text-coffee mb-6">Send Us A Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-taupe mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-sand rounded-md focus:ring-2 focus:ring-coffee focus:border-transparent transition-all duration-300 hover:border-coffee"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-taupe mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-sand rounded-md focus:ring-2 focus:ring-coffee focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-taupe mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-sand rounded-md focus:ring-2 focus:ring-coffee focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-taupe mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-2 border border-sand rounded-md focus:ring-2 focus:ring-coffee focus:border-transparent"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-coffee text-offwhite py-3 px-6 rounded-md hover:bg-coffee/90 transition-all duration-300 font-medium transform hover:scale-[1.02] hover:shadow-lg"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="bg-sand rounded-lg p-8 transform hover:scale-[1.02] transition-transform duration-300 backdrop-blur-sm bg-opacity-80">
              <h3 className="text-2xl font-bold text-coffee mb-6">Contact Information</h3>
              <p className="text-coffee mb-6">
                  Noura Aesthetic Studio is a professional safe space where we help clients feel good
                  about themselves through holistic care. Visit us today and begin your
                  transformation.
                </p>

              <div className="space-y-8">
                <div>
                  <h4 className="text-lg font-semibold text-coffee mb-2">Our Location</h4>
                  <p className="text-coffee">
                    Gate 3, House 2<br />
                    Mtito Andei Rd, Off-Lenana Rd, Kilimani<br />
                    Nairobi, Kenya
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-coffee mb-2">Working Hours</h4>
                  <p className="text-coffee">
                    Monday – Friday: 8:00 AM - 6:00 PM<br />
                    Saturday: 9:00 AM - 4:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-coffee mb-2">Get in Touch</h4>
                  <p className="text-coffee">
                    Phone: +254 712 67 67 67<br />
                    Email: info@thrivevitality.co.ke
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
