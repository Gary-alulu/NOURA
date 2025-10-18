'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Mail, Phone, MessageSquare, Star, Loader2 } from 'lucide-react';
import { fetchServices, Service } from '@/lib/services';
import BookingConfirmationModal from './BookingConfirmationModal';

interface BookingFormProps {
  service?: string;
  onClose?: () => void;
}

export default function BookingForm({ service, onClose }: BookingFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [services, setServices] = useState<Service[]>([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesError, setServicesError] = useState('');
  const [availableSlots, setAvailableSlots] = useState<any[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: service || '',
    date: '',
    time: '',
    notes: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    fetchServices();
  }, []);

  // Fetch available time slots when date changes
  useEffect(() => {
    if (formData.date) {
      fetchAvailableSlots(formData.date);
    }
  }, [formData.date]);

  const fetchServices = async () => {
    setServicesLoading(true);
    setServicesError('');
    
    try {
      const data = await fetchServices();
      setServices(data);
    } catch (error) {
      console.error('Error fetching services:', error);
      setServicesError('Failed to load services. Please refresh the page.');
      // Fallback to static services
      setServices([
        { _id: '1', name: 'Swedish Massage', description: 'Relaxing full body massage', price: 8000, duration: 60, category: 'Massage' },
        { _id: '2', name: 'Deep Tissue Massage', description: 'Therapeutic massage for muscle tension', price: 10000, duration: 90, category: 'Massage' },
        { _id: '3', name: 'Signature Facial', description: 'Customized facial treatment', price: 6000, duration: 45, category: 'Facial' },
        { _id: '4', name: 'Hot Stone Massage', description: 'Heated stone massage therapy', price: 12000, duration: 75, category: 'Massage' }
      ]);
    } finally {
      setServicesLoading(false);
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Full name is required';
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^[\d\s\-\(\)\+]{10,}$/.test(formData.phone.replace(/\s/g, ''))) {
      errors.phone = 'Please enter a valid phone number';
    }
    
    if (!formData.service) {
      errors.service = 'Please select a service';
    }
    
    if (!formData.date) {
      errors.date = 'Please select a date';
    } else {
      const selectedDate = new Date(formData.date);
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);
      
      if (selectedDate < tomorrow) {
        errors.date = 'Please select a date at least 1 day in advance';
      }
    }
    
    if (!formData.time) {
      errors.time = 'Please select a time';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
      return;
    }
    
    // Show confirmation modal
    setShowConfirmation(true);
  };

  const confirmBooking = async () => {
    setLoading(true);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const result = await response.json();
        setShowConfirmation(false);
        if (onClose) {
          onClose();
        } else {
          router.push('/booking-success');
        }
      } else {
        const error = await response.json();
        alert(error.message || 'Failed to submit booking. Please try again.');
        setShowConfirmation(false);
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('An error occurred. Please try again.');
      setShowConfirmation(false);
    } finally {
      setLoading(false);
    }
  };

  const fetchAvailableSlots = async (date: string) => {
    setSlotsLoading(true);
    try {
      const response = await fetch(`/api/bookings/available-slots?date=${date}`);
      const data = await response.json();
      if (data.success) {
        setAvailableSlots(data.slots);
      }
    } catch (error) {
      console.error('Error fetching available slots:', error);
      // Fallback to default time slots if API fails
      const defaultSlots = [
        { time: '09:00', available: true },
        { time: '10:00', available: true },
        { time: '11:00', available: true },
        { time: '12:00', available: true },
        { time: '13:00', available: true },
        { time: '14:00', available: true },
        { time: '15:00', available: true },
        { time: '16:00', available: true },
        { time: '17:00', available: true }
      ];
      setAvailableSlots(defaultSlots);
    } finally {
      setSlotsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getMinDate = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-lg shadow-xl p-8">
      <div className="mb-6">
        <h2 className="text-3xl font-serif text-coffee mb-2">Book Your Appointment</h2>
        <p className="text-coffee/70 font-sans">Fill out the form below to schedule your service. We'll confirm your booking within minutes.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-coffee mb-2">
              <User className="inline w-4 h-4 mr-2" />
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-coffee focus:border-transparent transition-all duration-200 font-sans ${
                formErrors.name ? 'border-red-500' : 'border-beige'
              }`}
              placeholder="Enter your full name"
            />
            {formErrors.name && (
              <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-coffee mb-2">
              <Mail className="inline w-4 h-4 mr-2" />
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-coffee focus:border-transparent transition-all duration-200 font-sans ${
                formErrors.email ? 'border-red-500' : 'border-beige'
              }`}
              placeholder="your@email.com"
            />
            {formErrors.email && (
              <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Phone Field */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-coffee mb-2">
              <Phone className="inline w-4 h-4 mr-2" />
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-coffee focus:border-transparent transition-all duration-200 font-sans ${
                formErrors.phone ? 'border-red-500' : 'border-beige'
              }`}
              placeholder="(555) 123-4567"
            />
            {formErrors.phone && (
              <p className="mt-1 text-sm text-red-600">{formErrors.phone}</p>
            )}
          </div>

          {/* Service Selection */}
          <div>
            <label htmlFor="service" className="block text-sm font-medium text-coffee mb-2">
              Service *
            </label>
            {servicesLoading ? (
              <div className="w-full px-4 py-3 border border-beige rounded-lg bg-gray-50 flex items-center justify-center">
                <Loader2 className="w-4 h-4 animate-spin text-coffee mr-2" />
                <span className="text-sm text-coffee/70">Loading services...</span>
              </div>
            ) : servicesError ? (
              <div className="w-full px-4 py-3 border border-red-300 rounded-lg bg-red-50">
                <p className="text-sm text-red-600">{servicesError}</p>
              </div>
            ) : (
              <select
                id="service"
                name="service"
                required
                value={formData.service}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-coffee focus:border-transparent transition-all duration-200 font-sans bg-white ${
                  formErrors.service ? 'border-red-500' : 'border-beige'
                }`}
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service._id} value={service.name}>
                    {service.name} - ${service.price} ({service.duration}min)
                  </option>
                ))}
              </select>
            )}
            {formErrors.service && (
              <p className="mt-1 text-sm text-red-600">{formErrors.service}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Date Field */}
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-coffee mb-2">
              <Calendar className="inline w-4 h-4 mr-2" />
              Preferred Date *
            </label>
            <input
              type="date"
              id="date"
              name="date"
              required
              min={getMinDate()}
              value={formData.date}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-coffee focus:border-transparent transition-all duration-200 font-sans ${
                formErrors.date ? 'border-red-500' : 'border-beige'
              }`}
            />
            {formErrors.date && (
              <p className="mt-1 text-sm text-red-600">{formErrors.date}</p>
            )}
          </div>

          {/* Time Field */}
          <div>
            <label htmlFor="time" className="block text-sm font-medium text-coffee mb-2">
              <Clock className="inline w-4 h-4 mr-2" />
              Preferred Time *
            </label>
            <select
              id="time"
              name="time"
              required
              value={formData.time}
              onChange={handleInputChange}
              disabled={!formData.date || slotsLoading}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-coffee focus:border-transparent transition-all duration-200 font-sans bg-white ${
                formErrors.time ? 'border-red-500' : 'border-beige'
              } ${!formData.date || slotsLoading ? 'bg-gray-100 cursor-not-allowed' : ''}`}
            >
              <option value="">{slotsLoading ? 'Loading...' : 'Select a time slot'}</option>
              {availableSlots.map((slot) => (
                <option 
                  key={slot.time} 
                  value={slot.time}
                  disabled={!slot.available}
                  className={!slot.available ? 'text-gray-400 line-through' : ''}
                >
                  {slot.time} {!slot.available ? '(Booked)' : ''}
                </option>
              ))}
            </select>
            {formErrors.time && (
              <p className="mt-1 text-sm text-red-600">{formErrors.time}</p>
            )}
            {!formData.date && (
              <p className="mt-1 text-sm text-coffee/60">Please select a date first</p>
            )}
          </div>
        </div>

        {/* Notes Field */}
        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-coffee mb-2">
            <FileText className="inline w-4 h-4 mr-2" />
            Additional Notes (Optional)
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            value={formData.notes}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-beige rounded-lg focus:ring-2 focus:ring-coffee focus:border-transparent transition-all duration-200 font-sans resize-none"
            placeholder="Any special requests or important information..."
          />
        </div>

        {/* Submit Button */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-coffee text-white py-4 px-6 rounded-lg font-sans font-semibold hover:bg-coffee/90 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                Submitting...
              </>
            ) : (
              'Book Now'
            )}
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-4 border border-coffee text-coffee rounded-lg font-sans font-semibold hover:bg-coffee/5 transition-colors duration-200"
            >
              Cancel
            </button>
          )}
        </div>

        <p className="text-xs text-coffee/60 font-sans text-center">
          By booking, you agree to our terms of service. We'll send you a confirmation email and may contact you via phone if needed.
        </p>
      </form>

      {/* Confirmation Modal */}
      <BookingConfirmationModal
        isOpen={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        bookingData={formData}
        onConfirm={confirmBooking}
        isLoading={loading}
      />
    </div>
  );
}