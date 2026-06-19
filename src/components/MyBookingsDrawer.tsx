/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { X, CalendarDays, Key, Trash2, ShieldAlert, BadgeCheck } from 'lucide-react';
import { UI_TRANSLATIONS } from '../data/translations';
import { Booking } from '../types';

interface MyBookingsDrawerProps {
  bookings: Booking[];
  onClose: () => void;
  onCancelBooking: (bookingId: string) => void;
  onCheckInBooking: (bookingId: string) => void;
  lang: 'en' | 'am';
}

export default function MyBookingsDrawer({
  bookings,
  onClose,
  onCancelBooking,
  onCheckInBooking,
  lang,
}: MyBookingsDrawerProps) {
  const activeBookings = bookings.filter((b) => b.status === 'confirmed');
  const totalLandedInvoces = activeBookings.reduce((sum, b) => sum + b.totalPrice, 0);

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-40 bg-navy-950/70 backdrop-blur-sm"
      />

      {/* Drawer Panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 26, stiffness: 220 }}
        className="fixed top-0 right-0 w-full sm:w-[480px] h-full bg-gold-50 shadow-2xl z-50 border-l border-gold-500/15 flex flex-col justify-between"
      >
        {/* Header Block */}
        <div className="p-6 bg-navy-950 text-white flex items-center justify-between border-b border-gold-500/10 shrink-0">
          <div>
            <h3 className="font-serif text-lg tracking-widest text-gold-200">
              {UI_TRANSLATIONS[lang].reservationsHub}
            </h3>
            <p className="text-[10px] uppercase font-sans text-white/50 tracking-wider">
              {UI_TRANSLATIONS[lang].checkoutTitle}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded border border-white/10 hover:border-gold-500 hover:bg-white/5 text-white/75 hover:text-gold-400 transition-all cursor-pointer pointer-events-auto animate-pulse"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* scrollable List Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* Stats Bar */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 bg-white border border-gold-500/10 rounded-xl shadow-sm text-center">
              <span className="text-[8px] uppercase text-navy-900/40 block tracking-wider font-semibold">{UI_TRANSLATIONS[lang].activeBookingsCount}</span>
              <span className="font-serif text-base font-bold text-navy-900">{activeBookings.length} {lang === 'en' ? 'Reservations' : 'ቦታዎች'}</span>
            </div>
            <div className="p-4 bg-white border border-gold-500/10 rounded-xl shadow-sm text-center">
              <span className="text-[8px] uppercase text-navy-900/40 block tracking-wider font-semibold">{UI_TRANSLATIONS[lang].totalBilling}</span>
              <span className="font-serif text-base font-bold text-gold-700">${totalLandedInvoces} USD</span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-navy-900/55 border-b border-gold-500/10 pb-2">
              {UI_TRANSLATIONS[lang].timelineSchedules} ({activeBookings.length})
            </h4>

            <AnimatePresence mode="popLayout">
              {activeBookings.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-10 border border-dashed border-gold-500/15 rounded-xl text-center bg-white"
                >
                  <CalendarDays className="w-10 h-10 text-gold-400/50 mx-auto mb-3" />
                  <p className="font-serif text-sm text-navy-900 font-bold mb-1">
                    {UI_TRANSLATIONS[lang].noRegisteredReserves}
                  </p>
                  <p className="text-[10px] text-navy-900/60 font-sans max-w-[200px] mx-auto">
                    {UI_TRANSLATIONS[lang].noReservesHelper}
                  </p>
                </motion.div>
              ) : (
                activeBookings.map((booking) => {
                  const isCheckedIn = (booking as any).isCheckedIn || false;
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      key={booking.id}
                      className="p-5 bg-white border border-gold-500/10 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 space-y-4"
                    >
                      {/* Title Bar details */}
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <span className="text-[8px] font-mono font-bold text-gold-700 bg-gold-100 px-2 py-0.5 rounded">
                            {booking.invoiceNumber}
                          </span>
                          <h5 className="font-serif text-base text-navy-900 font-bold mt-1.5">
                            {booking.roomName}
                          </h5>
                          <span className="text-[10px] text-navy-900/55 block">
                            {lang === 'en' ? 'Lead' : 'ዋና'} {UI_TRANSLATIONS[lang].fullNameLabel}: {booking.guestName} ({booking.guests} {lang === 'en' ? 'Guests' : 'እንግዶች'})
                          </span>
                        </div>

                        {/* Status Check badge */}
                        <div className="text-right">
                          {isCheckedIn ? (
                            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-300/30 font-bold px-2.5 py-0.5 rounded text-[9px] uppercase font-sans">
                              <BadgeCheck className="w-3 h-3" /> {UI_TRANSLATIONS[lang].checkedInBadge}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 border border-blue-400/20 font-sans font-semibold px-2 py-0.5 rounded text-[9px] uppercase">
                              {UI_TRANSLATIONS[lang].confirmedBadge}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Date span */}
                      <div className="grid grid-cols-2 gap-2 bg-gold-50/40 p-2.5 border border-gold-500/5 rounded-lg text-xs">
                        <div>
                          <span className="text-[8px] text-navy-900/40 block uppercase">{UI_TRANSLATIONS[lang].checkinDate}</span>
                          <span className="font-bold text-navy-900">{booking.checkIn}</span>
                        </div>
                        <div>
                          <span className="text-[8px] text-navy-900/40 block uppercase">{UI_TRANSLATIONS[lang].checkoutDate}</span>
                          <span className="font-bold text-navy-900">{booking.checkOut}</span>
                        </div>
                      </div>

                      {/* Controls Area */}
                      <div className="flex gap-2 pt-2 border-t border-gold-500/10">
                        {/* Check-In Action button */}
                        <button
                          onClick={() => onCheckInBooking(booking.id)}
                          disabled={isCheckedIn}
                          className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 border rounded font-sans text-[10px] uppercase tracking-wider font-extrabold transition-all duration-300 cursor-pointer pointer-events-auto ${
                            isCheckedIn
                              ? 'bg-emerald-500 border-emerald-500 text-white cursor-not-allowed opacity-85'
                              : 'border-gold-500/20 hover:border-gold-500 bg-gold-50/30 text-gold-800'
                          }`}
                        >
                          <Key className="w-3.5 h-3.5" />
                          <span>{isCheckedIn ? UI_TRANSLATIONS[lang].cardCleared : UI_TRANSLATIONS[lang].expressCheckin}</span>
                        </button>

                        {/* Cancel/Trash execution */}
                        <button
                          onClick={() => {
                            if (confirm(UI_TRANSLATIONS[lang].cancelConfirm)) {
                              onCancelBooking(booking.id);
                            }
                          }}
                          className="px-3 py-2 border border-red-500/10 hover:border-red-500 hover:bg-red-50 rounded text-red-600 transition-colors pointer-events-auto cursor-pointer"
                          aria-label="Cancel Reservation"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer Guard summary */}
        <div className="p-6 bg-navy-950 text-white border-t border-gold-500/10 shadow-inner flex items-center gap-3 shrink-0">
          <ShieldAlert className="w-5 h-5 text-gold-400 shrink-0" />
          <div className="text-[9px] text-white/50 tracking-wide font-sans leading-relaxed uppercase">
            {UI_TRANSLATIONS[lang].drawerHelper}
          </div>
        </div>
      </motion.div>
    </>
  );
}
