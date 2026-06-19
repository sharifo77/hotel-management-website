/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Room, HotelService, GalleryItem, Review } from '../types';

export const ROOMS_DATA: Room[] = [
  {
    id: 'room-std',
    name: 'Standard Heritage Room',
    price: 199,
    description: 'A refined space blending timeless architectural elements with modern comforts. Perfect for executive travelers or leisure seeking couples.',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    amenities: ['King Bed', 'Complimentary WiFi', 'Smart LED TV', 'Mini Bar', 'Espresso Machine'],
    size: '35 m²',
    maxOccupancy: 2,
    rating: 4.8,
    category: 'Standard'
  },
  {
    id: 'room-dlx',
    name: 'Deluxe Terrace Vista',
    price: 299,
    description: 'Spacious and stunning, offering panoramic floor-to-ceiling windows overlooking the magnificent stone terraces of Konso and sunset highlands.',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80',
    amenities: ['Grand King Bed', 'Private Balcony', 'Terrace View', 'Jaccuzi Tub', '24/7 Room Service'],
    size: '50 m²',
    maxOccupancy: 2,
    rating: 4.9,
    category: 'Deluxe'
  },
  {
    id: 'room-exe',
    name: 'Executive Mataya Suite',
    price: 499,
    description: 'The pinnacle of bespoke luxury, featuring dedicated office quarters, a grand salon area, private sun decks overlooking the valley, and premium concierge access.',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    amenities: ['Penthouse King Bed', 'Living Area', 'VIP Lounge Pass', 'Personal Butler', 'Luxury Bath Amenities'],
    size: '85 m²',
    maxOccupancy: 3,
    rating: 5.0,
    category: 'Suite'
  },
  {
    id: 'room-fam',
    name: 'Presidential Family Haven',
    price: 399,
    description: 'Generous dual-bedroom wings interconnected by a grand common living room. Crafted for ultimate family comfort and luxury stay.',
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
    amenities: ['1 King & 2 Queen Beds', 'Full Kitchenette', 'Interconnected Garden', 'Kids Play Station', 'Nanny Desk Option'],
    size: '75 m²',
    maxOccupancy: 5,
    rating: 4.7,
    category: 'Family'
  }
];

export const SERVICES_DATA: HotelService[] = [
  {
    id: 'srv-1',
    name: 'Aurelia Gastronomy',
    description: 'Exquisite fine dining directed by Michelin-starred culinary artists, crafting seasonal organic dishes.',
    iconName: 'Utensils'
  },
  {
    id: 'srv-2',
    name: 'Azure Terrace Pool',
    description: 'Stunning heated infinity pool merging seamlessly with Konso valley views, bordered by plush private cabanas.',
    iconName: 'Waves'
  },
  {
    id: 'srv-3',
    name: 'Soma Wellness Spa',
    description: 'Holistic therapies, hot-stone massages, mineral steam baths, and deep facial rituals for cell renewal.',
    iconName: 'Sparkles'
  },
  {
    id: 'srv-4',
    name: 'Apex Conference Hall',
    description: 'State-of-the-art acoustics, high-definition displays, and soundproof boards for elite events.',
    iconName: 'Briefcase'
  },
  {
    id: 'srv-5',
    name: 'Ultra Fiber Wi-Fi',
    description: 'Complementary unthrottled gigabit connectivity running seamlessly across all room walls.',
    iconName: 'Wifi'
  },
  {
    id: 'srv-6',
    name: 'VIP Chauffeur Transit',
    description: 'Bespoke airport transfers and local touring in luxury private sedans driven by certified guides.',
    iconName: 'Car'
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Mataya Scenic Villa',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
    category: 'room'
  },
  {
    id: 'gal-2',
    title: 'Aurelia Main Dining Room',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
    category: 'dining'
  },
  {
    id: 'gal-3',
    title: 'Soma Organic Massage Room',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    category: 'wellness'
  },
  {
    id: 'gal-4',
    title: 'Grand Marble Lobby Entrance',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
    category: 'lobby'
  },
  {
    id: 'gal-5',
    title: 'Sunset Swimming Infinity Line',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80',
    category: 'wellness'
  },
  {
    id: 'gal-6',
    title: 'Private Bed Chamber Suite',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
    category: 'room'
  },
  {
    id: 'gal-7',
    title: 'Wine Cellar & Tasting Salon',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
    category: 'dining'
  },
  {
    id: 'gal-8',
    title: 'Luxury Lounge Fireplace',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    category: 'lobby'
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    name: 'Helena Rostova',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    text: 'Our stay at Mataya Resort was an unforgettable experience. The Terrace Vista room was sheer perfection—there is nothing like waking up to the gorgeous views of the Konso stone terraces and highlands. Truly world-class hospitality.',
    stayDate: 'Stayed June 2026'
  },
  {
    id: 'rev-2',
    name: 'Marcus Sterling',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    text: 'Outstanding service. The Soma Spa treatment completely relaxed me after a frantic business quarter. Dinner at Aurelia was spectacular. Their attention to detail in service is matching that of 3-star Michelin levels.',
    stayDate: 'Stayed May 2026'
  },
  {
    id: 'rev-3',
    name: 'Dr. Evelyn Lin',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    text: 'A beautifully designed, calm ecosystem. We stayed in the Presidential Family Suite, and the childrens play quarters kept them fully engaged while my husband and I enjoyed quiet sunsets. Absolutely brilliant!',
    stayDate: 'Stayed April 2026'
  }
];
