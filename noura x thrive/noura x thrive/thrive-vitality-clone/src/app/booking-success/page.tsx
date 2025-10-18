import { CheckCircle, Clock, Phone } from 'lucide-react';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';

export default function BookingSuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-beige-to-offwhite">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="text-2xl font-serif text-coffee">
              Thrive Vitality
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link href="/services" className="text-coffee hover:text-coffee/70 font-sans">
                Services
              </Link>
              <Link href="/contact" className="text-coffee hover:text-coffee/70 font-sans">
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Success Content */}
      <main className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-lg shadow-xl p-8 md:p-12">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
            </div>
            
            <h1 className="text-4xl font-serif text-coffee mb-4">
              Booking Confirmed!
            </h1>
            
            <p className="text-lg text-coffee/80 font-sans mb-8 leading-relaxed">
              Thank you for booking with Thrive Vitality! Your appointment request has been received and we're preparing your confirmation.
            </p>

            <div className="bg-sand/50 rounded-lg p-6 mb-8">
              <div className="flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-coffee mr-3" />
                <h3 className="text-lg font-semibold text-coffee font-sans">What happens next?</h3>
              </div>
              
              <div className="text-left space-y-3 text-coffee/80 font-sans">
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-coffee text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">1</div>
                  <p><strong>Check your email</strong> - We've sent you a confirmation with your booking details.</p>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-coffee text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">2</div>
                  <p><strong>We'll contact you</strong> within the next few minutes to confirm your appointment time.</p>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-coffee text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">3</div>
                  <p><strong>Prepare for your visit</strong> - We'll send you any pre-appointment instructions if needed.</p>
                </div>
              </div>
            </div>

            <div className="bg-beige/30 rounded-lg p-6 mb-8">
              <div className="flex items-center justify-center mb-3">
                <Phone className="w-5 h-5 text-coffee mr-2" />
                <h3 className="text-lg font-semibold text-coffee font-sans">Need to make changes?</h3>
              </div>
              <p className="text-coffee/80 font-sans mb-3">
                If you need to reschedule or have questions about your appointment:
              </p>
              <p className="text-coffee font-semibold font-sans">
                Call us at (555) 123-4567
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/services"
                className="bg-coffee text-white px-8 py-3 rounded-lg font-sans font-semibold hover:bg-coffee/90 transition-colors duration-200"
              >
                Book Another Service
              </Link>
              <Link
                href="/"
                className="border border-coffee text-coffee px-8 py-3 rounded-lg font-sans font-semibold hover:bg-coffee/5 transition-colors duration-200"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}