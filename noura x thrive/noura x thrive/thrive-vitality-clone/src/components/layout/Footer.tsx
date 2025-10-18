'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Instagram, Twitter } from 'lucide-react';
import { FaTiktok } from 'react-icons/fa';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="contact" className="bg-coffee text-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col items-start"
          >
            <div className="mb-4">
              <img 
                src="/images/logo2.png" 
                alt="Noura Aesthetic Studio Logo" 
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-sand mb-4 leading-relaxed">
              Your partner in optimal health and wellness. Experience transformative therapies 
              tailored to reclaim your vitality and enhance your overall well-being.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="text-sand hover:text-offwhite transition-colors duration-200"
              >
                <FaTiktok className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="text-sand hover:text-offwhite transition-colors duration-200"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="text-sand hover:text-offwhite transition-colors duration-200"
              >
                <Twitter className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-offwhite mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sand hover:text-offwhite transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sand hover:text-offwhite transition-colors duration-200">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-sand hover:text-offwhite transition-colors duration-200">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sand hover:text-offwhite transition-colors duration-200">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-sand hover:text-offwhite transition-colors duration-200">
                  Pricing
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-offwhite mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sand hover:text-offwhite transition-colors duration-200">
                  IV Treatments
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sand hover:text-offwhite transition-colors duration-200">
                  Fat Freezing
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sand hover:text-offwhite transition-colors duration-200">
                  Wellness Therapy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sand hover:text-offwhite transition-colors duration-200">
                  Beauty Treatments
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-offwhite mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-beige mt-1 flex-shrink-0" />
                <span className="text-offwhite text-sm">
                  123 Wellness Avenue<br />
                  Nairobi, Kenya
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-beige flex-shrink-0" />
                <a href="tel:+254712345678" className="text-offwhite hover:text-offwhite transition-colors duration-200">
                  +254 712 345 678
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-beige flex-shrink-0" />
                <a href="mailto:info@thrivevitality.co.ke" className="text-offwhite hover:text-offwhite transition-colors duration-200">
                  info@thrivevitality.co.ke
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-beige flex-shrink-0" />
                <span className="text-offwhite text-sm">
                  Mon - Sat: 8:00 AM - 6:00 PM
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-beige/20 mt-12 pt-8 text-center"
        >
          <p className="text-sand text-sm">
            © 2024 Noura Aesthetic Studio. All rights reserved. | 
            <Link href="#" className="hover:text-offwhite transition-colors duration-200">
              Privacy Policy
            </Link> | 
            <Link href="#" className="hover:text-offwhite transition-colors duration-200">
              Terms of Service
            </Link>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}