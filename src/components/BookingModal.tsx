/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, User, Phone, Mail, FileText, CheckCircle2, Ticket } from 'lucide-react';
import { LOCALIZED_ROOMS_DATA, UI_TRANSLATIONS } from '../data/translations';
import { Room, Booking } from '../types';

interface BookingModalProps {
  initialSelectedRoom: Room | null;
  onClose: () => void;
  onBookingSuccess: (newBooking: Booking) => void;
  lang: 'en' | 'am';
}

export default function BookingModal({
  initialSelectedRoom,
  onClose,
  onBookingSuccess,
  lang,
}: BookingModalProps) {
  const roomsList = LOCALIZED_ROOMS_DATA[lang];
  const [step, setStep] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState<Room>(initialSelectedRoom || (roomsList[0] as any));

  // Form Fields
  const [checkIn, setCheckIn] = useState('2026-06-18');
  const [checkOut, setCheckOut] = useState('2026-06-20');
  const [guests, setGuests] = useState(2);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  // Form Validation Errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Summary Metrics
  const [totalNights, setTotalNights] = useState(2);
  const [totalPrice, setTotalPrice] = useState(0);

  // Success Booking Object
  const [finalBooking, setFinalBooking] = useState<Booking | null>(null);

  // Sync selected room if initialSelectedRoom changes
  useEffect(() => {
    if (initialSelectedRoom) {
      const matched = roomsList.find((r) => r.id === initialSelectedRoom.id);
      if (matched) {
        setSelectedRoom(matched as any);
      } else {
        setSelectedRoom(initialSelectedRoom);
      }
    }
  }, [initialSelectedRoom, lang, roomsList]);

  // Calculate nights and price when dates or selected room changes
  useEffect(() => {
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    if (!isNaN(d1.getTime()) && !isNaN(d2.getTime()) && d2 > d1) {
      const diffTime = Math.abs(d2.getTime() - d1.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setTotalNights(diffDays);
      setTotalPrice(diffDays * selectedRoom.price);
    } else {
      setTotalNights(0);
      setTotalPrice(0);
    }
  }, [checkIn, checkOut, selectedRoom]);

  const validateDates = () => {
    const errs: { [key: string]: string } = {};
    const today = new Date('2026-06-18');
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);

    if (isNaN(d1.getTime())) {
      errs.checkIn = lang === 'en' ? 'Invalid Check-In date' : 'ትክክለኛ ያልሆነ የመግቢያ ቀን';
    } else if (d1 < today) {
      errs.checkIn = lang === 'en' ? 'Check-in date cannot correspond to past parameters' : 'የመግቢያ ቀን ካለፈ ቀን መሆን አይችልም';
    }

    if (isNaN(d2.getTime())) {
      errs.checkOut = lang === 'en' ? 'Invalid Check-Out date' : 'ትክክለኛ ያልሆነ የመውጫ ቀን';
    } else if (d2 <= d1) {
      errs.checkOut = lang === 'en' ? 'Check-out date must succeed Check-In' : 'የመውጫ ቀን ከመግቢያ ቀን በኋላ መሆን አለበት';
    }

    if (guests > selectedRoom.maxOccupancy) {
      errs.guests = lang === 'en' 
        ? `The chosen room maxes out at ${selectedRoom.maxOccupancy} visitors` 
        : `የተመረጠው ክፍል ለመያዝ የሚችለው ቢበዛ ${selectedRoom.maxOccupancy} እንግዳ ነው።`;
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateGuestInfo = () => {
    const errs: { [key: string]: string } = {};

    if (!guestName.trim() || guestName.trim().length < 3) {
      errs.guestName = UI_TRANSLATIONS[lang].nameValidation;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!guestEmail.trim() || !emailPattern.test(guestEmail)) {
      errs.guestEmail = UI_TRANSLATIONS[lang].emailValidation;
    }

    if (!guestPhone.trim()) {
      errs.guestPhone = UI_TRANSLATIONS[lang].phoneValidation;
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (validateDates()) {
        setStep(2);
      }
    } else if (step === 2) {
      if (validateGuestInfo()) {
        setStep(3);
      }
    }
  };

  const handlePrevStep = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleConfirmReservation = () => {
    const invoiceNum = `MAT-${Math.floor(100000 + Math.random() * 900000)}`;
    const bookingId = `book-${Date.now()}`;
    
    const newBooking: Booking = {
      id: bookingId,
      roomId: selectedRoom.id,
      roomName: selectedRoom.name,
      checkIn,
      checkOut,
      guests,
      guestName,
      guestEmail,
      guestPhone,
      specialRequests: specialRequests.trim() || undefined,
      totalPrice,
      status: 'confirmed',
      bookingDate: '2026-06-18', // Current Simulated Date
      invoiceNumber: invoiceNum
    };

    setFinalBooking(newBooking);
    onBookingSuccess(newBooking);
    setStep(4);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.65 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-navy-950/80 backdrop-blur-md"
      />

      {/* Sheet Container */}
      <motion.div
        initial={{ y: 50, scale: 0.95, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 50, scale: 0.95, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="relative bg-gold-50 border border-gold-500/20 w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
      >
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-navy-950 border-b border-gold-500/10 shrink-0 text-white">
          <div className="flex items-center gap-2">
            <span className="p-1 px-1.5 rounded border border-gold-500/20 bg-navy-900 text-gold-400 font-serif text-xs font-semibold">MATAYA</span>
            <span className="font-serif tracking-widest text-gold-200">
              {step === 4 ? UI_TRANSLATIONS[lang].bookingConfirmed : UI_TRANSLATIONS[lang].reservationWizard}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded border border-white/10 hover:border-gold-500 hover:bg-white/5 text-white/75 hover:text-gold-400 transition-colors pointer-events-auto cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Wizard Steps indicator bar */}
        {step < 4 && (
          <div className="flex items-center justify-between px-8 py-4 bg-navy-900 shrink-0 text-white/50 border-b border-gold-500/5">
            <div className={`flex items-center gap-2 text-xs font-semibold tracking-wider ${step >= 1 ? 'text-gold-400' : ''}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center border text-[10px] ${step >= 1 ? 'border-gold-400 bg-gold-400 text-navy-950' : 'border-white/20'}`}>1</span>
              <span className="font-sans">{UI_TRANSLATIONS[lang].stepDates}</span>
            </div>
            <div className="flex-1 h-px bg-white/10 mx-4" />
            <div className={`flex items-center gap-2 text-xs font-semibold tracking-wider ${step >= 2 ? 'text-gold-400' : ''}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center border text-[10px] ${step >= 2 ? 'border-gold-400 bg-gold-400 text-navy-950' : 'border-white/20'}`}>2</span>
              <span className="font-sans">{UI_TRANSLATIONS[lang].stepGuest}</span>
            </div>
            <div className="flex-1 h-px bg-white/10 mx-4" />
            <div className={`flex items-center gap-2 text-xs font-semibold tracking-wider ${step >= 3 ? 'text-gold-400' : ''}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center border text-[10px] ${step >= 3 ? 'border-gold-400 bg-gold-400 text-navy-950' : 'border-white/20'}`}>3</span>
              <span className="font-sans">{UI_TRANSLATIONS[lang].stepReview}</span>
            </div>
          </div>
        )}

        {/* Scrollable Form Body */}
        <div className="p-6 md:p-8 overflow-y-auto flex-1">
          <AnimatePresence mode="wait">
            {/* STEP 1: Dates & Room Categories */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Select Preset Room */}
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-navy-900/60 font-semibold block">{UI_TRANSLATIONS[lang].preferredSanctuary}</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {roomsList.map((room) => (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => setSelectedRoom(room as any)}
                        className={`p-4 rounded-lg border text-left flex items-start justify-between transition-all duration-300 pointer-events-auto cursor-pointer ${
                          selectedRoom.id === room.id
                            ? 'bg-navy-900 border-navy-900 text-white shadow-md shadow-navy-100'
                            : 'bg-white border-gold-500/10 text-navy-900 hover:border-gold-500'
                        }`}
                      >
                        <div>
                          <div className={`font-serif text-sm font-bold ${selectedRoom.id === room.id ? 'text-gold-300' : 'text-navy-900'}`}>{room.name}</div>
                          <div className="text-[10px] uppercase font-sans tracking-wide opacity-75 mt-0.5">{UI_TRANSLATIONS[lang].capacityGuests}: {room.maxOccupancy}</div>
                        </div>
                        <span className={`font-serif text-sm font-bold ${selectedRoom.id === room.id ? 'text-gold-400' : 'text-gold-700'}`}>${room.price}/n</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grid check-in / check-out */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Check In */}
                  <div className="space-y-1.5 relative">
                    <label className="text-xs uppercase tracking-widest text-navy-900/60 font-semibold flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-gold-600" /> {UI_TRANSLATIONS[lang].checkinDate}</label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className={`w-full p-3 rounded-lg border bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm ${errors.checkIn ? 'border-red-500 bg-red-50/20' : 'border-gold-500/10'}`}
                    />
                    {errors.checkIn && <span className="text-[10px] text-red-500 block mt-1">{errors.checkIn}</span>}
                  </div>

                  {/* Check Out */}
                  <div className="space-y-1.5 relative">
                    <label className="text-xs uppercase tracking-widest text-navy-900/60 font-semibold flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-gold-600" /> {UI_TRANSLATIONS[lang].checkoutDate}</label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className={`w-full p-3 rounded-lg border bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm ${errors.checkOut ? 'border-red-500 bg-red-50/20' : 'border-gold-500/10'}`}
                    />
                    {errors.checkOut && <span className="text-[10px] text-red-500 block mt-1">{errors.checkOut}</span>}
                  </div>
                </div>

                {/* Guest selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-widest text-navy-900/60 font-semibold block">{UI_TRANSLATIONS[lang].totalGuests}</label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className={`w-full p-3 rounded-lg border bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm ${errors.guests ? 'border-red-500' : 'border-gold-500/10'}`}
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>
                          {num} {lang === 'en' ? 'Guests' : 'እንግዶች'}
                        </option>
                      ))}
                    </select>
                    {errors.guests && <span className="text-[10px] text-red-500 block mt-1">{errors.guests}</span>}
                  </div>

                  <div className="p-4 bg-gold-100/60 rounded-lg border border-gold-500/10 flex items-center justify-between shadow-inner">
                    <div>
                      <span className="text-[10px] uppercase font-sans text-navy-900/60 tracking-wider block">{UI_TRANSLATIONS[lang].durationSummary}</span>
                      <span className="font-serif text-lg font-extrabold text-navy-900">{totalNights} {lang === 'en' ? 'Nights stay' : 'ሌሊቶች ቆይታ'}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-sans text-navy-900/60 tracking-wider block">{UI_TRANSLATIONS[lang].totalEstimated}</span>
                      <span className="font-serif text-xl font-black text-gold-700">${totalPrice}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Guest Details */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                {/* Full Name */}
                <div className="space-y-1.5 relative">
                  <label className="text-xs uppercase tracking-widest text-navy-900/60 font-semibold flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-gold-600" /> {UI_TRANSLATIONS[lang].registerName}</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Marcus Sterling"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className={`w-full p-3 rounded-lg border bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm ${errors.guestName ? 'border-red-500 bg-red-50/10' : 'border-gold-500/10'}`}
                  />
                  {errors.guestName && <span className="text-[10px] text-red-500 block mt-1">{errors.guestName}</span>}
                </div>

                {/* Grid email and phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="space-y-1.5 relative">
                    <label className="text-xs uppercase tracking-widest text-navy-900/60 font-semibold flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-gold-600" /> {UI_TRANSLATIONS[lang].emailAddressLabel}</label>
                    <input
                      type="email"
                      required
                      placeholder="marcus@sterling.com"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className={`w-full p-3 rounded-lg border bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm ${errors.guestEmail ? 'border-red-500 bg-red-50/10' : 'border-gold-500/10'}`}
                    />
                    {errors.guestEmail && <span className="text-[10px] text-red-500 block mt-1">{errors.guestEmail}</span>}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5 relative">
                    <label className="text-xs uppercase tracking-widest text-navy-900/60 font-semibold flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-gold-600" /> {UI_TRANSLATIONS[lang].phoneLabel}</label>
                    <input
                      type="text"
                      required
                      placeholder="+251 911 304-4905"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className={`w-full p-3 rounded-lg border bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm ${errors.guestPhone ? 'border-red-500 bg-red-50/10' : 'border-gold-500/10'}`}
                    />
                    {errors.guestPhone && <span className="text-[10px] text-red-500 block mt-1">{errors.guestPhone}</span>}
                  </div>
                </div>

                {/* Special requests */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-widest text-navy-900/60 font-semibold flex items-center gap-1.5"><FileText className="w-3.5 h-3.5 text-gold-600" /> {UI_TRANSLATIONS[lang].specialRequests}</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Feather pillow constraints, allergen sensitive diet limits, late night check-in option..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="w-full p-3 rounded-lg border bg-white border-gold-500/10 focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm"
                  />
                  <span className="text-[9px] text-navy-900/40 font-mono tracking-tighter">{UI_TRANSLATIONS[lang].specialRequestsHelper}</span>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Review summary */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="text-center p-2 rounded bg-gold-100 border border-gold-500/20 max-w-sm mx-auto">
                  <span className="text-[10px] uppercase font-sans font-bold text-gold-700 tracking-widest animate-pulse">
                    {UI_TRANSLATIONS[lang].previewTitle}
                  </span>
                </div>

                {/* Recipient summary cards */}
                <div className="bg-white border border-gold-500/10 rounded-xl p-6 shadow-sm divide-y divide-gold-500/10 space-y-4">
                  {/* Room Selection details */}
                  <div className="pb-4 flex justify-between gap-6">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-navy-900/40 block">{UI_TRANSLATIONS[lang].assignedQuarters}</span>
                      <h4 className="font-serif text-lg font-bold text-navy-900">{selectedRoom.name}</h4>
                      <p className="text-xs text-navy-900/60 font-sans mt-0.5">{selectedRoom.size} — {guests} {lang === 'en' ? 'Guests' : 'እንግዶች'}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[9px] uppercase tracking-wider text-navy-900/40 block">{UI_TRANSLATIONS[lang].totalNights}</span>
                      <span className="font-serif text-lg font-bold text-navy-900">{totalNights} {lang === 'en' ? 'Nights' : 'ሌሊቶች'}</span>
                    </div>
                  </div>

                  {/* Dates Core range details */}
                  <div className="py-4 grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-navy-900/40 block">{UI_TRANSLATIONS[lang].checkinDate}</span>
                      <p className="font-serif text-base text-navy-900 font-bold">{checkIn}</p>
                      <p className="text-[10px] font-sans text-navy-900/50">{UI_TRANSLATIONS[lang].checkedInAt}</p>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-navy-900/40 block">{UI_TRANSLATIONS[lang].checkoutDate}</span>
                      <p className="font-serif text-base text-navy-900 font-bold">{checkOut}</p>
                      <p className="text-[10px] font-sans text-navy-900/50">{UI_TRANSLATIONS[lang].checkedOutAt}</p>
                    </div>
                  </div>

                  {/* Traveler core details */}
                  <div className="py-4">
                    <span className="text-[9px] uppercase tracking-wider text-navy-900/40 block">{UI_TRANSLATIONS[lang].leadTraveler}</span>
                    <h5 className="font-serif text-sm font-bold text-navy-900 mt-1">{guestName}</h5>
                    <p className="text-xs text-navy-900/60 font-sans">{guestEmail} | {guestPhone}</p>
                    {specialRequests.trim() && (
                      <p className="text-xs text-navy-900/60 bg-gold-50 border border-gold-200/40 p-2 rounded mt-2 font-serif italic text-navy-900/85">
                        "{specialRequests.trim()}"
                      </p>
                    )}
                  </div>

                  {/* Total pricing details */}
                  <div className="pt-4 flex justify-between items-center bg-gold-50/50 p-4 -mx-6 -mb-6 rounded-b-xl border-t border-gold-500/10">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-navy-900/50 block font-semibold">{UI_TRANSLATIONS[lang].taxesIncluded}</span>
                      <span className="text-xs text-navy-900 font-sans font-bold">{UI_TRANSLATIONS[lang].standardBilling}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] uppercase tracking-wider text-navy-900/40 block">{UI_TRANSLATIONS[lang].totalEstimated}</span>
                      <span className="font-serif text-2xl font-black text-gold-700">${totalPrice}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 4: Successful placement Receipt */}
            {step === 4 && finalBooking && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6 max-w-md mx-auto"
              >
                <div className="flex justify-center flex-col items-center gap-2">
                  <CheckCircle2 className="w-16 h-16 text-emerald-500" />
                  <h3 className="font-serif text-2xl md:text-3xl text-navy-900 tracking-tight leading-none">
                    {UI_TRANSLATIONS[lang].successWizardTitle}
                  </h3>
                  <span className="text-xs text-navy-900/60 font-sans font-light">
                    {UI_TRANSLATIONS[lang].successWizardSub}
                  </span>
                </div>

                {/* Elegant Ticket design */}
                <div className="bg-white border-2 border-dashed border-gold-500/25 rounded-2xl overflow-hidden shadow-xl text-left font-sans">
                  {/* Top Bar Logo */}
                  <div className="bg-navy-900 p-4 text-white flex items-center justify-between border-b border-gold-500/15">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-gold-400 block font-bold">{UI_TRANSLATIONS[lang].home === 'Home' ? 'MATAYA RESORT' : 'ማታያ ሪዞርት'}</span>
                      <span className="text-[9px] uppercase text-white/50 block tracking-tight">{UI_TRANSLATIONS[lang].ticketPass}</span>
                    </div>
                    <Ticket className="w-5 h-5 text-gold-500" />
                  </div>

                  {/* Middle Particulars */}
                  <div className="p-6 space-y-4 divide-y divide-gold-500/5">
                    <div className="grid grid-cols-2 gap-4 pb-3">
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-navy-900/40 block">{UI_TRANSLATIONS[lang].registerName}</span>
                        <span className="text-xs font-bold text-navy-900 block truncate">{finalBooking.guestName}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[8px] uppercase tracking-wider text-navy-900/40 block">{UI_TRANSLATIONS[lang].invoiceLabel}</span>
                        <span className="text-xs font-mono font-bold text-gold-700 block">{finalBooking.invoiceNumber}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 py-3">
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-navy-900/40 block">{UI_TRANSLATIONS[lang].checkinDate}</span>
                        <span className="text-xs font-bold text-navy-900">{finalBooking.checkIn}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[8px] uppercase tracking-wider text-navy-900/40 block">{UI_TRANSLATIONS[lang].checkoutDate}</span>
                        <span className="text-xs font-bold text-navy-900">{finalBooking.checkOut}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 py-3">
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-navy-900/40 block">{UI_TRANSLATIONS[lang].assignedQuarters}</span>
                        <span className="text-xs font-bold text-navy-500">{selectedRoom.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[8px] uppercase tracking-wider text-navy-900/40 block">{UI_TRANSLATIONS[lang].finalCost}</span>
                        <span className="text-xs font-serif font-black text-navy-900">${finalBooking.totalPrice}</span>
                      </div>
                    </div>

                    {/* Barcode Mock */}
                    <div className="pt-4 flex flex-col items-center">
                      {/* Stylized CSS Lines corresponding to Barcode */}
                      <div className="h-12 w-full flex items-center justify-center gap-[2.5px] bg-gold-50/50 border border-gold-500/10 py-1.5 rounded">
                        {[1.5, 4, 1.5, 3, 1, 4, 1, 2, 4, 1.5, 3, 1, 1.5, 4, 2, 1, 3.5, 1, 4, 1, 3, 2, 1, 4, 1.5].map((w, idx) => (
                          <div
                            key={idx}
                            style={{ width: `${w}px` }}
                            className="bg-navy-950 h-full rounded-sm"
                          />
                        ))}
                      </div>
                      <span className="text-[8px] uppercase tracking-[0.4em] font-mono text-navy-900/50 mt-1.5">
                        * {finalBooking.id.toUpperCase()} *
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Bottom Drawer bar */}
        <div className="px-6 py-4 bg-navy-950 border-t border-gold-500/10 shrink-0 flex items-center justify-between">
          {step < 4 ? (
            <>
              {/* Back button */}
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="px-5 py-2.5 rounded border border-white/20 hover:border-gold-500 hover:bg-white/5 text-white text-xs uppercase font-sans tracking-wider font-semibold duration-300 cursor-pointer pointer-events-auto shadow-sm"
                >
                  {UI_TRANSLATIONS[lang].back}
                </button>
              ) : (
                <div />
              )}

              {/* Next/Confirm triggers */}
              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-6 py-2.5 rounded bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-navy-900 shadow text-xs uppercase font-sans tracking-widest font-extrabold duration-305 hover:scale-[1.02] active:scale-[0.98] cursor-pointer pointer-events-auto"
                >
                  {UI_TRANSLATIONS[lang].continue}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirmReservation}
                  className="px-6 py-2.5 rounded bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-navy-900 shadow text-xs uppercase font-sans tracking-widest font-black duration-305 hover:scale-[1.02] active:scale-[0.98] cursor-pointer pointer-events-auto"
                >
                  {UI_TRANSLATIONS[lang].guarantee}
                </button>
              )}
            </>
          ) : (
            <div className="w-full">
              <button
                type="button"
                onClick={onClose}
                className="w-full text-center py-3 rounded bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-navy-900 shadow text-xs uppercase font-sans tracking-widest font-black transition-transform hover:scale-[1.01] cursor-pointer pointer-events-auto"
              >
                {UI_TRANSLATIONS[lang].dashboardBtn}
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
