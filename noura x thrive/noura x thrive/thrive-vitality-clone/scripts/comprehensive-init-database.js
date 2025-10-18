const { MongoClient, ObjectId } = require('mongodb');

// Connection URI - using the same default as the application
const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/noura';

// Comprehensive sample data for the wellness center
const comprehensiveData = {
  // Services data with complete pricing and details
  services: [
    {
      _id: new ObjectId(),
      name: 'IV Vitamin Therapy',
      description: 'Revitalizing IV therapy to boost your energy, immunity, and overall wellness with essential vitamins and minerals',
      price: 150,
      duration: 60,
      category: 'IV Therapy',
      isActive: true,
      isFeatured: true,
      tags: ['energy', 'immunity', 'wellness'],
      image: '/images/services/iv-therapy.jpg',
      benefits: ['Increased energy', 'Enhanced immunity', 'Better hydration', 'Improved skin health'],
      preparation: ['Drink plenty of water', 'Eat a light meal', 'Arrive 15 minutes early'],
      aftercare: ['Stay hydrated', 'Avoid alcohol for 24 hours', 'Rest if needed'],
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Cryolipolysis (Fat Freezing)',
      description: 'Non-invasive fat reduction treatment that targets stubborn fat cells using controlled cooling technology',
      price: 350,
      duration: 90,
      category: 'Body Contouring',
      isActive: true,
      isFeatured: true,
      tags: ['fat-reduction', 'body-sculpting', 'non-invasive'],
      image: '/images/services/fat-freezing.jpg',
      benefits: ['Permanent fat reduction', 'Non-surgical', 'No downtime', 'Targeted results'],
      preparation: ['Avoid caffeine', 'Wear comfortable clothing', 'Hydrate well'],
      aftercare: ['Massage treated area', 'Stay active', 'Maintain healthy diet'],
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Radiofrequency Skin Tightening',
      description: 'Advanced skin tightening and rejuvenation using radiofrequency energy to stimulate collagen production',
      price: 220,
      duration: 75,
      category: 'Skin Care',
      isActive: true,
      isFeatured: true,
      tags: ['anti-aging', 'skin-tightening', 'collagen'],
      image: '/images/services/skin-tightening.jpg',
      benefits: ['Firmer skin', 'Reduced wrinkles', 'Improved texture', 'Long-lasting results'],
      preparation: ['Clean skin', 'Remove makeup', 'Avoid sun exposure'],
      aftercare: ['Use sunscreen', 'Moisturize regularly', 'Avoid harsh products'],
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Physiotherapy Session',
      description: 'Professional physiotherapy and rehabilitation services for pain relief and improved mobility',
      price: 120,
      duration: 60,
      category: 'Therapy',
      isActive: true,
      tags: ['rehabilitation', 'pain-relief', 'mobility'],
      image: '/images/services/physiotherapy.jpg',
      benefits: ['Pain reduction', 'Improved mobility', 'Faster recovery', 'Prevent re-injury'],
      preparation: ['Wear comfortable clothing', 'Bring medical records', 'List current medications'],
      aftercare: ['Follow exercise plan', 'Apply ice if needed', 'Rest as recommended'],
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Chiropractic Adjustment',
      description: 'Expert chiropractic adjustments and spinal care for pain relief and optimal nervous system function',
      price: 100,
      duration: 45,
      category: 'Therapy',
      isActive: true,
      tags: ['spinal-care', 'pain-relief', 'adjustment'],
      image: '/images/services/chiropractic.jpg',
      benefits: ['Pain relief', 'Improved mobility', 'Better posture', 'Enhanced well-being'],
      preparation: ['Wear comfortable clothing', 'Avoid heavy meals', 'Arrive 10 minutes early'],
      aftercare: ['Stay hydrated', 'Avoid strenuous activity', 'Apply ice if needed'],
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Lymphatic Drainage Massage',
      description: 'Therapeutic lymphatic drainage massage to reduce swelling and detoxify the body',
      price: 90,
      duration: 60,
      category: 'Massage',
      isActive: true,
      tags: ['detox', 'swelling-reduction', 'relaxation'],
      image: '/images/services/lymphatic-drainage.jpg',
      benefits: ['Reduced swelling', 'Improved circulation', 'Detoxification', 'Relaxation'],
      preparation: ['Drink plenty of water', 'Avoid heavy meals', 'Wear loose clothing'],
      aftercare: ['Stay hydrated', 'Avoid alcohol', 'Light exercise'],
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Wood Therapy',
      description: 'Natural wood therapy for body contouring and cellulite reduction using specialized wooden tools',
      price: 130,
      duration: 75,
      category: 'Body Contouring',
      isActive: true,
      tags: ['cellulite-reduction', 'body-sculpting', 'natural'],
      image: '/images/services/wood-therapy.jpg',
      benefits: ['Cellulite reduction', 'Improved circulation', 'Natural contouring', 'Relaxation'],
      preparation: ['Exfoliate skin', 'Stay hydrated', 'Wear comfortable clothing'],
      aftercare: ['Moisturize skin', 'Stay active', 'Maintain healthy diet'],
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Deep Tissue Massage',
      description: 'Intensive deep tissue massage to relieve chronic muscle tension and pain',
      price: 110,
      duration: 90,
      category: 'Massage',
      isActive: true,
      tags: ['pain-relief', 'muscle-tension', 'deep-tissue'],
      image: '/images/services/deep-tissue.jpg',
      benefits: ['Muscle tension relief', 'Pain reduction', 'Improved mobility', 'Stress relief'],
      preparation: ['Communicate problem areas', 'Arrive early to relax', 'Avoid heavy meals'],
      aftercare: ['Drink plenty of water', 'Rest if needed', 'Apply heat or ice as needed'],
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Facial Rejuvenation',
      description: 'Advanced facial rejuvenation treatment combining multiple technologies for youthful skin',
      price: 180,
      duration: 90,
      category: 'Skin Care',
      isActive: true,
      tags: ['anti-aging', 'facial', 'rejuvenation'],
      image: '/images/services/facial-rejuvenation.jpg',
      benefits: ['Youthful appearance', 'Improved skin tone', 'Reduced fine lines', 'Radiant glow'],
      preparation: ['Clean face', 'Remove makeup', 'Avoid sun exposure'],
      aftercare: ['Use gentle products', 'Apply sunscreen', 'Stay hydrated'],
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ],

  // Staff members data
  staff: [
    {
      _id: new ObjectId(),
      name: 'Dr. Sarah Johnson',
      email: 'sarah.johnson@nourawellness.com',
      phone: '+1 (555) 123-4567',
      role: 'Medical Director',
      specialties: ['IV Therapy', 'Aesthetic Medicine'],
      bio: 'Dr. Sarah Johnson is a board-certified physician with over 10 years of experience in aesthetic medicine and wellness treatments.',
      image: '/images/staff/dr-sarah-johnson.jpg',
      isActive: true,
      rating: 4.9,
      totalReviews: 127,
      yearsOfExperience: 12,
      certifications: ['MD', 'Board Certified', 'Aesthetic Medicine Certified'],
      languages: ['English', 'Spanish'],
      workingHours: {
        monday: { start: '09:00', end: '17:00', available: true },
        tuesday: { start: '09:00', end: '17:00', available: true },
        wednesday: { start: '09:00', end: '17:00', available: true },
        thursday: { start: '09:00', end: '17:00', available: true },
        friday: { start: '09:00', end: '16:00', available: true },
        saturday: { start: '10:00', end: '14:00', available: true },
        sunday: { start: '', end: '', available: false }
      },
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Maria Rodriguez',
      email: 'maria.rodriguez@nourawellness.com',
      phone: '+1 (555) 234-5678',
      role: 'Senior Massage Therapist',
      specialties: ['Lymphatic Drainage', 'Deep Tissue', 'Wood Therapy'],
      bio: 'Maria Rodriguez is a licensed massage therapist with 8 years of experience specializing in therapeutic and relaxation massage techniques.',
      image: '/images/staff/maria-rodriguez.jpg',
      isActive: true,
      rating: 4.8,
      totalReviews: 94,
      yearsOfExperience: 8,
      certifications: ['Licensed Massage Therapist', 'Lymphatic Drainage Certified'],
      languages: ['English', 'Portuguese'],
      workingHours: {
        monday: { start: '10:00', end: '18:00', available: true },
        tuesday: { start: '10:00', end: '18:00', available: true },
        wednesday: { start: '10:00', end: '18:00', available: true },
        thursday: { start: '10:00', end: '18:00', available: true },
        friday: { start: '10:00', end: '17:00', available: true },
        saturday: { start: '09:00', end: '15:00', available: true },
        sunday: { start: '', end: '', available: false }
      },
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Dr. Michael Chen',
      email: 'michael.chen@nourawellness.com',
      phone: '+1 (555) 345-6789',
      role: 'Chiropractor',
      specialties: ['Chiropractic Care', 'Physiotherapy'],
      bio: 'Dr. Michael Chen is a licensed chiropractor with expertise in spinal adjustments, pain management, and rehabilitative therapy.',
      image: '/images/staff/dr-michael-chen.jpg',
      isActive: true,
      rating: 4.7,
      totalReviews: 156,
      yearsOfExperience: 6,
      certifications: ['Doctor of Chiropractic', 'Physical Therapy Certified'],
      languages: ['English', 'Mandarin'],
      workingHours: {
        monday: { start: '08:00', end: '16:00', available: true },
        tuesday: { start: '08:00', end: '16:00', available: true },
        wednesday: { start: '08:00', end: '16:00', available: true },
        thursday: { start: '08:00', end: '16:00', available: true },
        friday: { start: '08:00', end: '15:00', available: true },
        saturday: { start: '09:00', end: '13:00', available: true },
        sunday: { start: '', end: '', available: false }
      },
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Jessica Williams',
      email: 'jessica.williams@nourawellness.com',
      phone: '+1 (555) 456-7890',
      role: 'Aesthetician',
      specialties: ['Skin Tightening', 'Facial Rejuvenation'],
      bio: 'Jessica Williams is a licensed aesthetician specializing in advanced skincare treatments and non-invasive facial rejuvenation procedures.',
      image: '/images/staff/jessica-williams.jpg',
      isActive: true,
      rating: 4.9,
      totalReviews: 78,
      yearsOfExperience: 5,
      certifications: ['Licensed Aesthetician', 'RF Treatment Certified'],
      languages: ['English'],
      workingHours: {
        monday: { start: '11:00', end: '19:00', available: true },
        tuesday: { start: '11:00', end: '19:00', available: true },
        wednesday: { start: '11:00', end: '19:00', available: true },
        thursday: { start: '11:00', end: '19:00', available: true },
        friday: { start: '11:00', end: '18:00', available: true },
        saturday: { start: '10:00', end: '16:00', available: true },
        sunday: { start: '', end: '', available: false }
      },
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ],

  // Users/Clients data
  users: [
    {
      _id: new ObjectId(),
      name: 'Admin User',
      email: 'admin@nourawellness.com',
      password: '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
      role: 'admin',
      phone: '+1 (555) 000-0001',
      isActive: true,
      emailVerified: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'John Smith',
      email: 'john.smith@email.com',
      password: '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
      role: 'user',
      phone: '+1 (555) 111-1111',
      dateOfBirth: new Date('1985-03-15'),
      address: '123 Main St, New York, NY 10001',
      isActive: true,
      emailVerified: true,
      createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // 90 days ago
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Emily Johnson',
      email: 'emily.johnson@email.com',
      password: '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
      role: 'user',
      phone: '+1 (555) 222-2222',
      dateOfBirth: new Date('1990-07-22'),
      address: '456 Oak Ave, Brooklyn, NY 11201',
      isActive: true,
      emailVerified: true,
      createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000), // 60 days ago
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Michael Brown',
      email: 'michael.brown@email.com',
      password: '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
      role: 'user',
      phone: '+1 (555) 333-3333',
      dateOfBirth: new Date('1982-11-08'),
      address: '789 Pine Rd, Queens, NY 11101',
      isActive: true,
      emailVerified: true,
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Sarah Davis',
      email: 'sarah.davis@email.com',
      password: '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
      role: 'user',
      phone: '+1 (555) 444-4444',
      dateOfBirth: new Date('1988-05-12'),
      address: '321 Elm St, Manhattan, NY 10002',
      isActive: true,
      emailVerified: true,
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), // 15 days ago
      updatedAt: new Date()
    }
  ],

  // Sample bookings data
  bookings: [
    {
      _id: new ObjectId(),
      clientId: new ObjectId('507f1f77bcf86cd799439011'), // John Smith
      staffId: new ObjectId('507f1f77bcf86cd799439001'), // Dr. Sarah Johnson
      serviceId: new ObjectId('507f1f77bcf86cd799439000'), // IV Therapy
      date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // Tomorrow
      startTime: '10:00',
      endTime: '11:00',
      duration: 60,
      status: 'confirmed',
      notes: 'First time IV therapy, slightly nervous',
      specialRequests: 'Prefer private room if available',
      price: 150,
      discount: 0,
      finalPrice: 150,
      paymentStatus: 'paid',
      paymentMethod: 'Credit Card',
      reminderSent: true,
      confirmationSent: true,
      createdBy: new ObjectId('507f1f77bcf86cd799439010'), // Admin
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      clientId: new ObjectId('507f1f77bcf86cd799439012'), // Emily Johnson
      staffId: new ObjectId('507f1f77bcf86cd799439002'), // Maria Rodriguez
      serviceId: new ObjectId('507f1f77bcf86cd799439006'), // Lymphatic Drainage
      date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // Day after tomorrow
      startTime: '14:00',
      endTime: '15:00',
      duration: 60,
      status: 'confirmed',
      notes: 'Post-surgery lymphatic drainage',
      specialRequests: 'Extra pillows needed',
      price: 90,
      discount: 10,
      finalPrice: 80,
      paymentStatus: 'paid',
      paymentMethod: 'Cash',
      reminderSent: true,
      confirmationSent: true,
      createdBy: new ObjectId('507f1f77bcf86cd799439010'), // Admin
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      updatedAt: new Date()
    }
  ],

  // Sample reviews data
  reviews: [
    {
      _id: new ObjectId(),
      bookingId: new ObjectId('507f1f77bcf86cd799439020'),
      clientId: new ObjectId('507f1f77bcf86cd799439011'),
      serviceId: new ObjectId('507f1f77bcf86cd799439000'),
      staffId: new ObjectId('507f1f77bcf86cd799439001'),
      rating: 5,
      title: 'Amazing IV Therapy Experience!',
      comment: 'Dr. Johnson was incredibly professional and made me feel completely at ease. The IV therapy session was relaxing and I felt energized for days afterward. Highly recommend!',
      images: ['/images/reviews/iv-therapy-review-1.jpg'],
      isVerified: true,
      isApproved: true,
      isFeatured: true,
      helpfulVotes: 12,
      response: {
        text: 'Thank you so much for your kind words! We\'re thrilled that you had a positive experience with our IV therapy. Looking forward to seeing you again soon.',
        author: 'Dr. Sarah Johnson',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      },
      tags: ['professional', 'energizing', 'relaxing'],
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      bookingId: new ObjectId('507f1f77bcf86cd799439021'),
      clientId: new ObjectId('507f1f77bcf86cd799439012'),
      serviceId: new ObjectId('507f1f77bcf86cd799439006'),
      staffId: new ObjectId('507f1f77bcf86cd799439002'),
      rating: 5,
      title: 'Excellent Lymphatic Drainage',
      comment: 'Maria is absolutely amazing! Her lymphatic drainage technique is so effective. I could feel the difference immediately after my post-surgery treatment.',
      images: [],
      isVerified: true,
      isApproved: true,
      isFeatured: true,
      helpfulVotes: 8,
      response: {
        text: 'I\'m so happy the treatment helped with your recovery! It was a pleasure working with you.',
        author: 'Maria Rodriguez',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      tags: ['effective', 'healing', 'professional'],
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      bookingId: new ObjectId(),
      clientId: new ObjectId('507f1f77bcf86cd799439013'),
      serviceId: new ObjectId('507f1f77bcf86cd799439001'),
      staffId: new ObjectId('507f1f77bcf86cd799439001'),
      rating: 4,
      title: 'Great Fat Freezing Results',
      comment: 'I\'ve seen noticeable results after just one session! Dr. Johnson explained the process thoroughly and made me feel comfortable throughout the treatment.',
      images: ['/images/reviews/fat-freezing-results.jpg'],
      isVerified: true,
      isApproved: true,
      isFeatured: false,
      helpfulVotes: 15,
      tags: ['effective', 'comfortable', 'informative'],
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      updatedAt: new Date()
    }
  ],

  // Settings data
  settings: [
    {
      _id: new ObjectId(),
      type: 'system',
      siteName: 'Noura Wellness Center',
      siteDescription: 'Premier wellness and aesthetic services for your health and beauty needs',
      contactEmail: 'info@nourawellness.com',
      contactPhone: '+1 (555) 123-4567',
      address: '123 Wellness Blvd, New York, NY 10001',
      timezone: 'America/New_York',
      currency: 'USD',
      currencySymbol: '$',
      bookingWindow: 90,
      cancellationWindow: 24,
      emailNotifications: true,
      smsNotifications: true,
      requireConfirmation: true,
      allowGuestBooking: false,
      autoConfirm: false,
      workingHours: {
        monday: { open: '09:00', close: '18:00', enabled: true },
        tuesday: { open: '09:00', close: '18:00', enabled: true },
        wednesday: { open: '09:00', close: '18:00', enabled: true },
        thursday: { open: '09:00', close: '18:00', enabled: true },
        friday: { open: '09:00', close: '18:00', enabled: true },
        saturday: { open: '10:00', close: '16:00', enabled: true },
        sunday: { open: '10:00', close: '14:00', enabled: false }
      },
      socialMedia: {
        facebook: 'https://facebook.com/nourawellness',
        instagram: 'https://instagram.com/nourawellness',
        twitter: 'https://twitter.com/nourawellness',
        linkedin: 'https://linkedin.com/company/nourawellness'
      },
      businessHours: {
        monday: '9:00 AM - 6:00 PM',
        tuesday: '9:00 AM - 6:00 PM',
        wednesday: '9:00 AM - 6:00 PM',
        thursday: '9:00 AM - 6:00 PM',
        friday: '9:00 AM - 6:00 PM',
        saturday: '10:00 AM - 4:00 PM',
        sunday: 'Closed'
      },
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ],

  // Service categories
  serviceCategories: [
    {
      _id: new ObjectId(),
      name: 'IV Therapy',
      description: 'Intravenous vitamin and mineral treatments',
      isActive: true,
      image: '/images/categories/iv-therapy.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Body Contouring',
      description: 'Non-invasive body sculpting and fat reduction',
      isActive: true,
      image: '/images/categories/body-contouring.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Skin Care',
      description: 'Advanced skincare and rejuvenation treatments',
      isActive: true,
      image: '/images/categories/skin-care.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Therapy',
      description: 'Chiropractic and physiotherapy services',
      isActive: true,
      image: '/images/categories/therapy.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: new ObjectId(),
      name: 'Massage',
      description: 'Therapeutic and relaxation massage services',
      isActive: true,
      image: '/images/categories/massage.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ]
};

async function initComprehensiveDatabase() {
  const client = new MongoClient(uri);
  
  try {
    console.log('🚀 Starting comprehensive database initialization...');
    await client.connect();
    console.log('✅ Connected to MongoDB successfully!');

    const dbName = uri.split('/').pop() || 'noura';
    const db = client.db(dbName);
    
    console.log(`📁 Using database: ${dbName}`);

    // Clear existing collections
    const collections = await db.listCollections().toArray();
    console.log(`🗑️  Found ${collections.length} existing collections`);

    // Initialize collections in order (respect dependencies)
    const collectionsToCreate = [
      'serviceCategories',
      'services', 
      'staff',
      'users',
      'bookings',
      'reviews',
      'settings'
    ];

    for (const collectionName of collectionsToCreate) {
      console.log(`\n📦 Setting up ${collectionName} collection...`);
      
      // Drop existing collection if it exists
      try {
        await db.collection(collectionName).drop();
        console.log(`   🗑️  Dropped existing ${collectionName} collection`);
      } catch (err) {
        // Collection doesn't exist, which is fine
      }

      // Create collection
      await db.createCollection(collectionName);
      console.log(`   ✅ Created ${collectionName} collection`);

      // Insert data if available
      if (comprehensiveData[collectionName]) {
        const result = await db.collection(collectionName).insertMany(comprehensiveData[collectionName]);
        console.log(`   📊 Inserted ${result.insertedCount} documents into ${collectionName}`);
      }

      // Create indexes
      await createIndexes(db, collectionName);
    }

    console.log('\n🎯 Database initialization completed successfully!');
    
    // Show final statistics
    const finalCollections = await db.listCollections().toArray();
    console.log(`\n📈 Final database statistics:`);
    
    for (const collection of finalCollections) {
      const count = await db.collection(collection.name).countDocuments();
      console.log(`   • ${collection.name}: ${count} documents`);
    }

    console.log('\n✨ All collections are now populated with comprehensive data!');
    console.log('\n🔑 Key features added:');
    console.log('   • 8 comprehensive services with detailed pricing and descriptions');
    console.log('   • 4 professional staff members with specialties and schedules');
    console.log('   • 5 user accounts (1 admin + 4 clients)');
    console.log('   • 2 sample bookings with realistic data');
    console.log('   • 3 verified reviews with responses');
    console.log('   • Complete system settings and configurations');
    console.log('   • 5 service categories for organization');

  } catch (error) {
    console.error('❌ Error initializing database:', error);
  } finally {
    await client.close();
    console.log('\n🔒 Database connection closed.');
  }
}

async function createIndexes(db, collectionName) {
  console.log(`   🔍 Creating indexes for ${collectionName}...`);
  
  switch (collectionName) {
    case 'services':
      await db.collection(collectionName).createIndex({ name: 1 });
      await db.collection(collectionName).createIndex({ category: 1 });
      await db.collection(collectionName).createIndex({ isActive: 1 });
      await db.collection(collectionName).createIndex({ isFeatured: -1 });
      await db.collection(collectionName).createIndex({ price: 1 });
      break;
      
    case 'staff':
      await db.collection(collectionName).createIndex({ email: 1 }, { unique: true });
      await db.collection(collectionName).createIndex({ isActive: 1 });
      await db.collection(collectionName).createIndex({ role: 1 });
      await db.collection(collectionName).createIndex({ rating: -1 });
      break;
      
    case 'users':
      await db.collection(collectionName).createIndex({ email: 1 }, { unique: true });
      await db.collection(collectionName).createIndex({ role: 1 });
      await db.collection(collectionName).createIndex({ isActive: 1 });
      break;
      
    case 'bookings':
      await db.collection(collectionName).createIndex({ clientId: 1, date: -1 });
      await db.collection(collectionName).createIndex({ staffId: 1, date: 1 });
      await db.collection(collectionName).createIndex({ date: 1, startTime: 1 });
      await db.collection(collectionName).createIndex({ status: 1 });
      await db.collection(collectionName).createIndex({ createdAt: -1 });
      break;
      
    case 'reviews':
      await db.collection(collectionName).createIndex({ serviceId: 1, rating: -1 });
      await db.collection(collectionName).createIndex({ staffId: 1, rating: -1 });
      await db.collection(collectionName).createIndex({ clientId: 1, createdAt: -1 });
      await db.collection(collectionName).createIndex({ isApproved: 1, isFeatured: -1, createdAt: -1 });
      break;
      
    case 'serviceCategories':
      await db.collection(collectionName).createIndex({ name: 1 });
      await db.collection(collectionName).createIndex({ isActive: 1 });
      break;
  }
  
  console.log(`   ✅ Indexes created for ${collectionName}`);
}

// Run the comprehensive initialization
initComprehensiveDatabase().catch(console.error);