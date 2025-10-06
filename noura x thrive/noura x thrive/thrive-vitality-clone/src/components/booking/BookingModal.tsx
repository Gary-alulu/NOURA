'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, User, Mail, Phone, FileText, CheckCircle, AlertCircle } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  date?: string;
  time?: string;
}

// Services will be fetched from API
// const services = [
//   { id: 'therapy', name: 'Therapy Session', duration: '60 min', price: '$120' },
//   { id: 'wellness', name: 'Wellness Coaching', duration: '45 min', price: '$90' },
//   { id: 'consultation', name: 'Initial Consultation', duration: '30 min', price: '$60' },
//   { id: 'follow-up', name: 'Follow-up Session', duration: '45 min', price: '$80' }
// ];

const timeSlots = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
];

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    notes: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [services, setServices] = useState<any[]>([]);
  const [availableSlots, setAvailableSlots] = useState<any[]>([]);
  const [isLoadingServices, setIsLoadingServices] = useState(true);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    fetchServices();
  }, []);

  // Fetch available services
  const fetchServices = async () => {
    try {
      const response = await fetch('/api/services');
      const data = await response.json();
      setServices(data.services || data); // Handle both response formats
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setIsLoadingServices(false);
    }
  };

  // Fetch available time slots when date changes
  useEffect(() => {
    if (formData.date) {
      fetchAvailableSlots(formData.date);
    }
  }, [formData.date]);

  const fetchAvailableSlots = async (date: string) => {
    setIsLoadingSlots(true);
    try {
      const response = await fetch(`/api/bookings/available-slots?date=${date}`);
      const data = await response.json();
      if (data.success) {
        setAvailableSlots(data.slots);
      }
    } catch (error) {
      console.error('Error fetching available slots:', error);
    } finally {
      setIsLoadingSlots(false);
    }
  };

  // Form validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s\-\(\)]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    if (!formData.service) {
      newErrors.service = 'Please select a service';
    }
    
    if (!formData.date) {
      newErrors.date = 'Please select a date';
    }
    
    if (!formData.time) {
      newErrors.time = 'Please select a time slot';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setSubmitSuccess(true);
        setTimeout(() => {
          onClose();
          // Reset form after modal closes
          setTimeout(() => {
            setFormData({
              name: '',
              email: '',
              phone: '',
              service: '',
              date: '',
              time: '',
              notes: ''
            });
            setSubmitSuccess(false);
            setErrors({});
          }, 300);
        }, 3000);
      } else {
        const errorData = await response.json();
        alert('Booking failed: ' + (errorData.error || 'Please try again'));
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const getMinDate = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden border border-amber-100"
              onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            {/* Header */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 border-b border-amber-100">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold text-coffee mb-2">
                      Book Your Consultation
                    </h2>
                    <p className="text-amber-700">
                      Schedule your wellness consultation with our expert team
                    </p>
                  </div>
                  <motion.button
                    onClick={onClose}
                    className="text-amber-600 hover:text-coffee transition-all duration-200 p-2 rounded-full hover:bg-amber-100"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.button>
                </div>
              </div>

            <div className="p-8">
              <AnimatePresence mode="wait">
                {!showSuccess ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-6"
                  >
                    {/* Header */}
                    <div className="text-center mb-8">
                      <h2 className="text-3xl font-serif text-coffee mb-2">Book Your Consultation</h2>
                      <p className="text-taupe font-sans">Fill in your details and we'll confirm your booking.</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Service Selection */}
                      <div>
                        <label className="block text-sm font-medium text-coffee mb-2">
                          Select Service *
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-coffee focus:border-transparent font-sans bg-white ${
                            errors.service ? 'border-red-500' : 'border-beige'
                          }`}
                          required
                        >
                          <option value="">Select a service</option>
                          {isLoadingServices ? (
                            <option value="">Loading services...</option>
                          ) : (
                            services.map((service) => (
                              <option key={service._id} value={service._id}>
                                {service.name} - ${service.price}
                              </option>
                            ))
                          )}
                        </select>
                        {errors.service && (
                          <p className="text-red-500 text-sm mt-1 flex items-center">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.service}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Date */}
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
                            errors.date ? 'border-red-500' : 'border-beige'
                          }`}
                        />
                        {errors.date && (
                          <p className="text-red-500 text-sm mt-1 flex items-center">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.date}
                          </p>
                        )}
                      </div>

                      {/* Time */}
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
                          disabled={!formData.date || isLoadingSlots}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-coffee focus:border-transparent transition-all duration-200 font-sans bg-white ${
                            errors.time ? 'border-red-500' : 'border-beige'
                          } ${!formData.date ? 'bg-gray-100 cursor-not-allowed' : ''}`}
                        >
                          <option value="">{isLoadingSlots ? 'Loading...' : 'Select a time slot'}</option>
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
                        {errors.time && (
                          <p className="text-red-500 text-sm mt-1 flex items-center">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.time}
                          </p>
                        )}
                      </div>
                      </div>

                      {/* Contact Information */}
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent ${
                              errors.name ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="Enter your full name"
                            required
                          />
                          {errors.name && (
                            <p className="mt-1 text-sm text-red-600 flex items-center">
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.name}
                            </p>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Email *
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent ${
                                errors.email ? 'border-red-500' : 'border-gray-300'
                              }`}
                              placeholder="your@email.com"
                              required
                            />
                            {errors.email && (
                              <p className="mt-1 text-sm text-red-600 flex items-center">
                                <AlertCircle className="w-4 h-4 mr-1" />
                                {errors.email}
                              </p>
                            )}
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Phone *
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent ${
                                errors.phone ? 'border-red-500' : 'border-gray-300'
                              }`}
                              placeholder="(555) 123-4567"
                              required
                            />
                            {errors.phone && (
                              <p className="mt-1 text-sm text-red-600 flex items-center">
                                <AlertCircle className="w-4 h-4 mr-1" />
                                {errors.phone}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Notes */}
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
                          placeholder="Any special requirements or questions..."
                        />
                      </div>

                      {/* Submit Button */}
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-coffee text-white py-4 rounded-lg font-semibold text-lg hover:bg-coffee-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center justify-center">
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                            Processing...
                          </span>
                        ) : (
                          'Confirm Booking'
                        )}
                      </motion.button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute inset-0 flex items-center justify-center bg-white rounded-2xl z-10"
                  >
                    <div className="text-center px-6">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ 
                          delay: 0.1, 
                          type: "spring", 
                          stiffness: 200,
                          damping: 15
                        }}
                        className="w-24 h-24 bg-coffee rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                      >
                        <CheckCircle className="w-12 h-12 text-white" />
                      </motion.div>
                      
                      <motion.h3 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-3xl font-bold text-coffee mb-3"
                      >
                        Booking Confirmed!
                      </motion.h3>
                      
                      <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-gray-600 mb-6 text-lg"
                      >
                        Thank you for booking with us! We've received your appointment request and will send you a confirmation email shortly with all the details.
                      </motion.p>
                      
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6"
                      >
                        <p className="text-amber-800 text-sm">
                          <strong>What's next?</strong><br/>
                          • Check your email for confirmation<br/>
                          • Add the appointment to your calendar<br/>
                          • We'll send you a reminder 24 hours before
                        </p>
                      </motion.div>
                      
                      <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        onClick={onClose}
                        className="bg-coffee text-white px-8 py-3 rounded-lg font-medium hover:bg-coffee-dark transition-colors duration-200 shadow-md hover:shadow-lg"
                      >
                        Close & Return to Website
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}