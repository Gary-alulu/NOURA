import Footer from '@/components/layout/Footer';
import BookingForm from '@/components/booking/BookingForm';

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-gradient-beige-to-offwhite">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <a href="/" className="text-2xl font-serif text-coffee">
              Thrive Vitality
            </a>
            <nav className="hidden md:flex space-x-8">
              <a href="/services" className="text-coffee hover:text-coffee/70 font-sans">
                Services
              </a>
              <a href="/contact" className="text-coffee hover:text-coffee/70 font-sans">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Booking Section */}
      <main className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif text-coffee mb-4">
              Book Your Appointment
            </h1>
            <p className="text-lg text-coffee/80 font-sans max-w-2xl mx-auto">
              Experience the transformative power of our wellness services. Book your appointment in less than 60 seconds.
            </p>
          </div>

          <BookingForm />
        </div>
      </main>

      <Footer />
    </div>
  );
}