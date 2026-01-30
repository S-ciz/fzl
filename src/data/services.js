export const services = [
  {
    id: 'code08-lesson',
    name: 'Code 08 Driving Lesson',
    description: 'Professional driving instruction for light motor vehicles (cars)',
    category: 'lesson',
    licenseType: 'Code 08',
    pricePerHour: 350,
    features: [
      'One-on-one instruction',
      'Dual-control training vehicle',
      'Pick-up and drop-off available',
      'Progress tracking'
    ]
  },
  {
    id: 'code10-lesson',
    name: 'Code 10 Driving Lesson',
    description: 'Professional driving instruction for heavy motor vehicles (trucks)',
    category: 'lesson',
    licenseType: 'Code 10',
    pricePerHour: 450,
    features: [
      'Experienced truck instructors',
      'Modern training vehicles',
      'Comprehensive road training',
      'Test preparation included'
    ]
  },
  {
    id: 'code08-full',
    name: 'Code 08 Full Course',
    description: 'Complete learner to license package for cars',
    category: 'course',
    licenseType: 'Code 08',
    price: 4500,
    includes: '15 hours of lessons + test booking assistance',
    features: [
      '15 hours of practical training',
      'Learner\'s license guidance',
      'Test booking assistance',
      'Free re-test preparation (1 session)'
    ]
  },
  {
    id: 'code10-full',
    name: 'Code 10 Full Course',
    description: 'Complete learner to license package for trucks',
    category: 'course',
    licenseType: 'Code 10',
    price: 7500,
    includes: '20 hours of lessons + test booking assistance',
    features: [
      '20 hours of practical training',
      'Learner\'s license guidance',
      'Test booking assistance',
      'Free re-test preparation (1 session)'
    ]
  },
  {
    id: 'car-hire',
    name: 'Car Hire for Test',
    description: 'Rent our vehicle for your driving test (JHB only)',
    category: 'hire',
    licenseType: 'Code 08',
    price: 800,
    note: 'Johannesburg area only',
    features: [
      'Well-maintained test vehicle',
      'Pre-test warm-up session',
      'Drop-off at testing center',
      'Includes fuel'
    ]
  },
  {
    id: 'truck-hire',
    name: 'Truck Hire for Test',
    description: 'Rent our truck for your driving test (JHB only)',
    category: 'hire',
    licenseType: 'Code 10',
    price: 1500,
    note: 'Johannesburg area only',
    features: [
      'Test-ready truck',
      'Pre-test warm-up session',
      'Drop-off at testing center',
      'Includes fuel'
    ]
  }
]

export const lessonTypes = [
  { value: 'Code 08', label: 'Code 08 (Light Motor Vehicle)', pricePerHour: 350 },
  { value: 'Code 10', label: 'Code 10 (Heavy Motor Vehicle)', pricePerHour: 450 }
]

export const timeSlots = [
  '07:00', '08:00', '09:00', '10:00', '11:00',
  '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
]
