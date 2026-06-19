/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Room {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  amenities: string[];
  size: string;
  maxOccupancy: number;
  rating: number;
  category: string;
}

export interface Booking {
  id: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
  totalPrice: number;
  status: 'confirmed' | 'cancelled';
  bookingDate: string;
  invoiceNumber: string;
}

export interface HotelService {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  category: 'room' | 'wellness' | 'dining' | 'lobby';
}

export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  stayDate: string;
}
