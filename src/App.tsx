/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, Star, Quote, Heart } from 'lucide-react';

// Subcomponents
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import RoomsSection from './components/RoomsSection';
import ServicesSection from './components/ServicesSection';
import FoodsSection from './components/FoodsSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import MyBookingsDrawer from './components/MyBookingsDrawer';

// Static assets/data
import { Booking, Room } from './types';
import { UI_TRANSLATIONS, LOCALIZED_REVIEWS_DATA } from './data/translations';

export default function App() {
  const [lang, setLang] = useState<'en' | 'am'>('en');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  
  // Panel States
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);
  
  // UI Scroll elements
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  // Initialize and load persistent bookings
  useEffect(() => {
    const cached = localStorage.getItem('mataya_resort_bookings');
    if (cached) {
      try {
        setBookings(JSON.parse(cached));
      } catch (e) {
        console.error('Error parsing bookings cache', e);
      }
    } else {
      // Inoculate beautiful initial preset booking for stellar demonstration
      const demoBooking: Booking = {
        id: 'demo-1',
        roomId: 'room-dlx',
        roomName: 'Deluxe Terrace Vista',
        checkIn: '2026-06-25',
        checkOut: '2026-06-28',
        guests: 2,
        guestName: 'Helena Rostova',
        guestEmail: 'helena@rostova.com',
        guestPhone: '+251 (911) 555-9000',
        totalPrice: 897,
        status: 'confirmed',
        bookingDate: '2026-06-18',
        invoiceNumber: 'MAT-849301'
      };
      setBookings([demoBooking]);
      localStorage.setItem('mataya_resort_bookings', JSON.stringify([demoBooking]));
    }

    // Scroll display toggle
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Save bookings whenever changed
  const saveBookings = (updated: Booking[]) => {
    setBookings(updated);
    localStorage.setItem('mataya_resort_bookings', JSON.stringify(updated));
  };

  const handleOpenBookingWizard = (room: Room | null = null) => {
    setSelectedRoom(room);
    setIsBookingOpen(true);
  };

  const handleBookingSuccess = (newBooking: Booking) => {
    const updated = [newBooking, ...bookings];
    saveBookings(updated);
  };

  const handleCancelBooking = (bookingId: string) => {
    const updated = bookings.map((b) =>
      b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
    );
    saveBookings(updated);
  };

  const handleCheckInBooking = (bookingId: string) => {
    const updated = bookings.map((b) =>
      b.id === bookingId ? { ...b, isCheckedIn: true } : b
    );
    saveBookings(updated);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="min-h-screen bg-gold-50 text-navy-900 antialiased selection:bg-gold-500 selection:text-navy-950">
      {/* Floating Scroll to Top trigger */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-40 p-3 bg-navy-900 border border-gold-500/30 hover:border-gold-400 text-gold-400 hover:text-gold-200 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer pointer-events-auto"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Primary Sticky Header */}
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenBookings={() => setIsMyBookingsOpen(true)}
        bookingCount={bookings.filter((b) => b.status === 'confirmed').length}
      />

      {/* Main Container */}
      <main className="w-full">
        {/* Fullscreen Hero Landing */}
        <Hero lang={lang} onBookNow={() => handleOpenBookingWizard(null)} />

        {/* Editorial About Us Story */}
        <AboutUs lang={lang} />

        {/* Room showcase & selection section */}
        <RoomsSection lang={lang} onSelectRoom={(room) => handleOpenBookingWizard(room)} />

        {/* Amenity services section */}
        <ServicesSection lang={lang} />

        {/* Traditional Konso local foods & heritage dining */}
        <FoodsSection lang={lang} />

        {/* Responsive lightbox image gallery */}
        <GallerySection lang={lang} />

        {/* Immersive Testimonial Carousel Section */}
        <section className="py-24 bg-navy-900 text-white overflow-hidden relative border-t border-gold-500/10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gold-500/[0.03] rounded-full blur-[100px] pointer-events-none" />
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            {/* Header */}
            <span className="text-gold-400 uppercase tracking-[0.3em] font-sans text-xs font-semibold block mb-4">
              {UI_TRANSLATIONS[lang].reviewSub}
            </span>
            <Quote className="w-12 h-12 text-gold-500/40 mx-auto mb-6" />

            {/* Carousel Item with exit controls */}
            <div className="min-h-[220px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReviewIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <p className="font-serif text-lg md:text-2xl text-gold-100 italic font-light leading-relaxed max-w-3xl mx-auto">
                    "{LOCALIZED_REVIEWS_DATA[lang][activeReviewIndex].text}"
                  </p>

                  <div className="flex flex-col items-center">
                    <img
                      src={LOCALIZED_REVIEWS_DATA[lang][activeReviewIndex].avatar}
                      alt={LOCALIZED_REVIEWS_DATA[lang][activeReviewIndex].name}
                      className="w-12 h-12 rounded-full object-cover border border-gold-500/30 mb-2.5 shadow-md"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex gap-1 mb-1.5 text-gold-400">
                      {Array.from({ length: LOCALIZED_REVIEWS_DATA[lang][activeReviewIndex].rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="font-serif text-sm font-bold text-white tracking-widest uppercase">
                      {LOCALIZED_REVIEWS_DATA[lang][activeReviewIndex].name}
                    </span>
                    <span className="text-[10px] text-white/50 tracking-wide font-sans">
                      {LOCALIZED_REVIEWS_DATA[lang][activeReviewIndex].stayDate}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Dots indicators */}
            <div className="flex justify-center gap-2.5 mt-8">
              {LOCALIZED_REVIEWS_DATA[lang].map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveReviewIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 pointer-events-auto cursor-pointer ${
                    activeReviewIndex === idx ? 'bg-gold-500 w-6' : 'bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Inquire Online Form container */}
        <ContactSection lang={lang} />
      </main>

      {/* Luxury Footer with quick jump controls */}
      <Footer lang={lang} onOpenBookings={() => setIsMyBookingsOpen(true)} />

      {/* Core Booking wizard Modal */}
      <AnimatePresence>
        {isBookingOpen && (
          <BookingModal
            lang={lang}
            initialSelectedRoom={selectedRoom}
            onClose={() => setIsBookingOpen(false)}
            onBookingSuccess={handleBookingSuccess}
          />
        )}
      </AnimatePresence>

      {/* My Bookings slideout drawer Dashboard */}
      <AnimatePresence>
        {isMyBookingsOpen && (
          <MyBookingsDrawer
            lang={lang}
            bookings={bookings}
            onClose={() => setIsMyBookingsOpen(false)}
            onCancelBooking={handleCancelBooking}
            onCheckInBooking={handleCheckInBooking}
          />
        )}
      </AnimatePresence>


      {/* Sweet mini inline Heart detail for luxury touch */}
      <div className="py-4 bg-navy-950 text-center text-white/20 text-[9px] uppercase tracking-widest border-t border-white/5">
        Designed with <Heart className="w-3 h-3 text-red-500/40 inline mx-0.5 animate-pulse" /> for hotel management excellence
      </div>
    </div>
  );
}
