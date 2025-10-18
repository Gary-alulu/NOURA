import Link from 'next/link';
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-800 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <div className="mb-4">
            <img 
              src="/images/logo2.png" 
              alt="Noura Aesthetic Studio Logo" 
              className="h-16 w-auto object-contain"
            />
          </div>
          <p className="text-sm text-gray-300 leading-relaxed">
            Your journey to holistic well-being starts here. We offer advanced and therapeutic treatments to nurture your body, mind, and spirit.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-serif text-amber-300 mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="text-gray-300 hover:text-amber-300 transition-colors text-sm">Home</Link></li>
            <li><Link href="/services" className="text-gray-300 hover:text-amber-300 transition-colors text-sm">Services</Link></li>
            <li><Link href="/pricing" className="text-gray-300 hover:text-amber-300 transition-colors text-sm">Pricing</Link></li>
            <li><Link href="/about" className="text-gray-300 hover:text-amber-300 transition-colors text-sm">About Us</Link></li>
            <li><Link href="/contact" className="text-gray-300 hover:text-amber-300 transition-colors text-sm">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-serif text-amber-300 mb-4">Contact Us</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-center"><Mail className="w-4 h-4 mr-2" /> info@thrivevitality.com</li>
            <li className="flex items-center"><Phone className="w-4 h-4 mr-2" /> +1 (555) 123-4567</li>
            <li>123 Wellness Ave, Suite 100, City, Country</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-serif text-amber-300 mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-300 hover:text-amber-300 transition-colors"><Facebook className="w-6 h-6" /></a>
            <a href="#" className="text-gray-300 hover:text-amber-300 transition-colors"><Instagram className="w-6 h-6" /></a>
            <a href="#" className="text-gray-300 hover:text-amber-300 transition-colors"><Twitter className="w-6 h-6" /></a>
            <a href="#" className="text-gray-300 hover:text-amber-300 transition-colors"><Linkedin className="w-6 h-6" /></a>
          </div>
        </div>
      </div>

      {/* Copyright and Disclaimer */}
      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
        <p>&copy; {currentYear} Noura Aesthetic Studio. All rights reserved.</p>
        <p className="mt-2">Disclaimer: The information on this site is not intended to be a substitute for professional medical advice.</p>
      </div>
    </footer>
  );
}