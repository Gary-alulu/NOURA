const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

// Comprehensive service data based on the provided treatment list
const comprehensiveServices = [
  // BODY MASSAGE
  {
    name: 'Wood Therapy',
    description: 'Natural wood therapy for body contouring and cellulite reduction using specialized wooden tools',
    price: 7000,
    duration: 90,
    category: 'Body Massage',
    isActive: true
  },
  {
    name: 'Swedish Massage',
    description: 'Classic Swedish massage for relaxation and stress relief with gentle, flowing techniques',
    price: 6000,
    duration: 60,
    category: 'Body Massage',
    isActive: true
  },
  {
    name: 'Hot Stone Massage',
    description: 'Therapeutic hot stone massage using heated stones to relieve muscle tension and promote deep relaxation',
    price: 8000,
    duration: 90,
    category: 'Body Massage',
    isActive: true
  },
  {
    name: 'Deep Tissue Massage',
    description: 'Intensive deep tissue massage to relieve chronic muscle tension and pain',
    price: 10000,
    duration: 90,
    category: 'Body Massage',
    isActive: true
  },
  {
    name: 'Aromatherapy Massage',
    description: 'Relaxing aromatherapy massage using essential oils for enhanced therapeutic benefits',
    price: 7500,
    duration: 60,
    category: 'Body Massage',
    isActive: true
  },
  {
    name: 'Lymphatic Drainage Massage',
    description: 'Therapeutic lymphatic drainage massage to reduce swelling and detoxify the body',
    price: 6000,
    duration: 60,
    category: 'Body Massage',
    isActive: true
  },

  // FACIALS
  {
    name: 'Signature Deep Cleanse Facial',
    description: 'Comprehensive deep cleansing facial to purify and refresh your skin',
    price: 3500,
    duration: 60,
    category: 'Facials',
    isActive: true
  },
  {
    name: 'Microdermabrasion',
    description: 'Advanced microdermabrasion treatment for skin resurfacing and rejuvenation',
    price: 8000,
    duration: 60,
    category: 'Advanced Facials',
    isActive: true
  },
  {
    name: 'Hydrafacial',
    description: 'Premium hydrafacial treatment combining cleansing, exfoliation, extraction and hydration',
    price: 12000,
    duration: 90,
    category: 'Advanced Facials',
    isActive: true
  },
  {
    name: 'Microneedling',
    description: 'Professional microneedling treatment to stimulate collagen production and skin renewal',
    price: 7500,
    duration: 75,
    category: 'Advanced Facials',
    isActive: true
  },
  {
    name: 'Skin Tag Removal',
    description: 'Safe and effective skin tag removal treatment',
    price: 5000,
    duration: 30,
    category: 'Advanced Facials',
    isActive: true
  },
  {
    name: 'Chemical Peel',
    description: 'Professional chemical peel for skin renewal and brightening',
    price: 6500,
    duration: 45,
    category: 'Advanced Facials',
    isActive: true
  },
  {
    name: 'Oxygen Facial',
    description: 'Revitalizing oxygen facial to nourish and hydrate your skin',
    price: 8500,
    duration: 60,
    category: 'Advanced Facials',
    isActive: true
  },
  {
    name: 'LED Light Therapy Facial',
    description: 'Advanced LED light therapy facial for acne treatment and skin rejuvenation',
    price: 7000,
    duration: 60,
    category: 'Advanced Facials',
    isActive: true
  },
  {
    name: 'Anti-aging Facial',
    description: 'Specialized anti-aging facial to reduce fine lines and restore youthful appearance',
    price: 9000,
    duration: 75,
    category: 'Specialized Facials',
    isActive: true
  },
  {
    name: 'Brightening Facial',
    description: 'Radiance-boosting facial to even skin tone and enhance natural glow',
    price: 7500,
    duration: 60,
    category: 'Specialized Facials',
    isActive: true
  },
  {
    name: 'Acne Treatment Facial',
    description: 'Targeted acne treatment facial to clear blemishes and prevent future breakouts',
    price: 5500,
    duration: 60,
    category: 'Specialized Facials',
    isActive: true
  },
  {
    name: 'Backne Treatment',
    description: 'Specialized back acne treatment for clear, smooth skin',
    price: 6000,
    duration: 60,
    category: 'Specialized Facials',
    isActive: true
  },

  // SPA PACKAGES
  {
    name: 'Noura Signature Glow',
    description: 'Our signature 90-minute package combining the best of our treatments for ultimate radiance',
    price: 15000,
    duration: 90,
    category: 'Spa Packages',
    isActive: true
  },
  {
    name: 'Bridal Radiance Ritual',
    description: 'Special bridal package for glowing skin on your special day, 90 minutes of pure luxury',
    price: 18000,
    duration: 90,
    category: 'Spa Packages',
    isActive: true
  },
  {
    name: 'Mother Daughter Escape',
    description: 'Relaxing mother-daughter spa package for bonding and rejuvenation',
    price: 22000,
    duration: 120,
    category: 'Spa Packages',
    isActive: true
  },
  {
    name: 'Luminance Indulgence',
    description: 'Luxurious luminance package for complete skin brightening and rejuvenation',
    price: 20000,
    duration: 120,
    category: 'Spa Packages',
    isActive: true
  },
  {
    name: 'Quick Glow Ritual',
    description: 'Express glow ritual for busy schedules, perfect lunchtime pick-me-up',
    price: 5000,
    duration: 45,
    category: 'Spa Packages',
    isActive: true
  },

  // WAXING SERVICES
  {
    name: 'Brazilian Wax',
    description: 'Professional Brazilian waxing service with gentle, hygienic techniques',
    price: 4000,
    duration: 45,
    category: 'Waxing Services',
    isActive: true
  },
  {
    name: 'Bikini Line Wax',
    description: 'Bikini line waxing for clean, smooth results',
    price: 2500,
    duration: 30,
    category: 'Waxing Services',
    isActive: true
  },
  {
    name: 'Full Arm Wax',
    description: 'Complete arm waxing for smooth, hair-free skin',
    price: 3500,
    duration: 45,
    category: 'Waxing Services',
    isActive: true
  },
  {
    name: 'Half Leg Wax',
    description: 'Lower or upper leg waxing service',
    price: 3000,
    duration: 40,
    category: 'Waxing Services',
    isActive: true
  },
  {
    name: 'Chest Wax',
    description: 'Professional chest waxing for men',
    price: 4000,
    duration: 45,
    category: 'Waxing Services',
    isActive: true
  },
  {
    name: 'Underarms Wax',
    description: 'Underarm waxing for clean, smooth results',
    price: 2000,
    duration: 20,
    category: 'Waxing Services',
    isActive: true
  },
  {
    name: 'Full Legs Wax',
    description: 'Complete leg waxing from thighs to toes',
    price: 5000,
    duration: 60,
    category: 'Waxing Services',
    isActive: true
  },
  {
    name: 'Hollywood Wax',
    description: 'Complete Hollywood waxing service',
    price: 4500,
    duration: 50,
    category: 'Waxing Services',
    isActive: true
  },

  // NAILS BAR
  {
    name: 'Gel Manicure',
    description: 'Long-lasting gel manicure with perfect finish',
    price: 3500,
    duration: 60,
    category: 'Nails Bar',
    isActive: true
  },
  {
    name: 'Regular Pedicure',
    description: 'Classic pedicure with nail care and polish',
    price: 2800,
    duration: 45,
    category: 'Nails Bar',
    isActive: true
  },

  // ADVANCED TREATMENTS
  {
    name: 'PRP Face Treatment',
    description: 'Platelet-Rich Plasma therapy for facial rejuvenation and skin renewal',
    price: 15000,
    duration: 90,
    category: 'PRP Treatments',
    isActive: true
  },
  {
    name: 'PRP Under Eye Treatment',
    description: 'Specialized PRP treatment for under-eye dark circles and fine lines',
    price: 8000,
    duration: 45,
    category: 'PRP Treatments',
    isActive: true
  },
  {
    name: 'O Shot PRP Treatment',
    description: 'PRP O-shot treatment for enhanced intimate wellness',
    price: 20000,
    duration: 60,
    category: 'PRP Treatments',
    isActive: true
  },
  {
    name: 'PRP Nasolabial Treatment',
    description: 'PRP treatment for nasolabial folds and smile lines',
    price: 12000,
    duration: 60,
    category: 'PRP Treatments',
    isActive: true
  },
  {
    name: 'PRP Hair Treatment',
    description: 'PRP therapy for hair restoration and growth stimulation',
    price: 18000,
    duration: 90,
    category: 'PRP Treatments',
    isActive: true
  },
  {
    name: 'Dermal Fillers',
    description: 'Premium dermal fillers for volume restoration and wrinkle reduction',
    price: 25000,
    duration: 60,
    category: 'Fillers',
    isActive: true
  },
  {
    name: 'Botox Treatment',
    description: 'Professional Botox injections for wrinkle reduction and facial contouring',
    price: 20000,
    duration: 45,
    category: 'Botox',
    isActive: true
  },
  {
    name: 'Steroid Injections',
    description: 'Medical steroid injections for various therapeutic purposes',
    price: 8000,
    duration: 30,
    category: 'Medical Treatments',
    isActive: true
  },
  {
    name: 'Tattoo Removal',
    description: 'Advanced tattoo removal using laser technology',
    price: 12000,
    duration: 60,
    category: 'Removal Treatments',
    isActive: true
  },
  {
    name: 'Stretch Mark Removal',
    description: 'Effective stretch mark removal and skin texture improvement',
    price: 15000,
    duration: 90,
    category: 'Removal Treatments',
    isActive: true
  },

  // IV DRIPS
  {
    name: 'Brightening IV Drip',
    description: 'IV therapy with brightening agents for radiant, even skin tone',
    price: 8000,
    duration: 60,
    category: 'IV Therapy',
    isActive: true
  },
  {
    name: 'Anti-aging IV Drip',
    description: 'Anti-aging IV therapy with powerful antioxidants and vitamins',
    price: 10000,
    duration: 60,
    category: 'IV Therapy',
    isActive: true
  },
  {
    name: 'Detox IV Drip',
    description: 'Detoxifying IV therapy to cleanse and rejuvenate your system',
    price: 7000,
    duration: 60,
    category: 'IV Therapy',
    isActive: true
  },
  {
    name: 'Hangover IV Drip',
    description: 'Rapid hangover relief IV therapy with hydration and vitamins',
    price: 6000,
    duration: 45,
    category: 'IV Therapy',
    isActive: true
  },
  {
    name: 'Libido IV Drip',
    description: 'Libido-enhancing IV therapy with specialized nutrients',
    price: 9000,
    duration: 60,
    category: 'IV Therapy',
    isActive: true
  },
  {
    name: 'Iron IV Drip',
    description: 'Iron infusion therapy for energy and vitality',
    price: 8000,
    duration: 60,
    category: 'IV Therapy',
    isActive: true
  },
  {
    name: 'High Dose Vitamin C IV',
    description: 'High-dose vitamin C IV therapy for immune support and skin health',
    price: 8500,
    duration: 60,
    category: 'IV Therapy',
    isActive: true
  },
  {
    name: 'Energy IV Drip',
    description: 'Energy-boosting IV therapy with B-vitamins and amino acids',
    price: 7500,
    duration: 60,
    category: 'IV Therapy',
    isActive: true
  },

  // LIPO SHOTS & MESOTHERAPY
  {
    name: 'Lipo Shots Weight Loss',
    description: 'Lipotropic injections for enhanced fat burning and weight loss support',
    price: 5000,
    duration: 30,
    category: 'Weight Loss',
    isActive: true
  },
  {
    name: 'Mesotherapy Treatment',
    description: 'Mesotherapy for targeted fat reduction and cellulite treatment',
    price: 12000,
    duration: 60,
    category: 'Weight Loss',
    isActive: true
  },

  // HEAD SPA & SAUNA
  {
    name: 'Head Spa Treatment',
    description: 'Luxurious head spa treatment for scalp health and relaxation',
    price: 4500,
    duration: 60,
    category: 'Head Spa',
    isActive: true
  },
  {
    name: 'Sauna Session',
    description: 'Detoxifying sauna session for relaxation and wellness',
    price: 2000,
    duration: 45,
    category: 'Sauna',
    isActive: true
  },

  // CUSTOMIZABLE VOUCHERS
  {
    name: 'Customizable Spa Voucher',
    description: 'Perfect gift voucher that can be customized for any of our services',
    price: 10000,
    duration: 60,
    category: 'Gift Vouchers',
    isActive: true
  }
];

async function updateServices() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Get database connection
    const db = mongoose.connection.db;
    
    // Use direct database operations since there's no Service model
    const servicesCollection = db.collection('services');

    // Clear existing services
    await servicesCollection.deleteMany({});
    console.log('Cleared existing services');

    // Insert new comprehensive services
    const result = await servicesCollection.insertMany(comprehensiveServices);
    console.log(`Successfully inserted ${result.length} services`);

    // Show summary by category
    const categorySummary = comprehensiveServices.reduce((acc, service) => {
      acc[service.category] = (acc[service.category] || 0) + 1;
      return acc;
    }, {});

    console.log('\nServices by category:');
    Object.entries(categorySummary).forEach(([category, count]) => {
      console.log(`- ${category}: ${count} services`);
    });

  } catch (error) {
    console.error('Error updating services:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

updateServices();