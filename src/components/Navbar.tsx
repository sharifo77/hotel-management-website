/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, CalendarDays, Compass } from 'lucide-react';
import { UI_TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  onOpenBookings: () => void;
  bookingCount: number;
  lang: 'en' | 'am';
  setLang: (lang: 'en' | 'am') => void;
}

export default function Navbar({ onOpenBookings, bookingCount, lang, setLang }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const menuItems = [
    { id: 'home', label: UI_TRANSLATIONS[lang].home },
    { id: 'about', label: UI_TRANSLATIONS[lang].about },
    { id: 'rooms', label: UI_TRANSLATIONS[lang].rooms },
    { id: 'services', label: UI_TRANSLATIONS[lang].services },
    { id: 'dining-heritage', label: UI_TRANSLATIONS[lang].dining },
    { id: 'gallery', label: UI_TRANSLATIONS[lang].gallery },
    { id: 'contact', label: UI_TRANSLATIONS[lang].contact },
  ];

  // Monitor scroll for solid background transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple active link calculation based on scroll offset
      const offsets = menuItems.map((item) => {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          return { id: item.id, top: Math.abs(rect.top) };
        }
        return { id: item.id, top: Infinity };
      });

      const closest = offsets.reduce((prev, curr) => (curr.top < prev.top ? curr : prev));
      if (closest.top < 300) {
        setActiveSection(closest.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lang]);

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-navy-900/95 backdrop-blur-md shadow-lg border-b border-gold-500/10 py-4'
            : 'bg-gradient-to-b from-navy-950/80 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo & Brand */}
          <button
            onClick={() => handleScrollTo('home')}
            className="flex items-center gap-3 group text-left cursor-pointer animate-fade-in"
          >
            <div className="p-2.5 rounded border border-gold-500/30 bg-navy-950 flex shadow-inner group-hover:border-gold-500 transition-colors duration-300">
              <Compass className="w-6 h-6 text-gold-500 group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <div>
              <span className="font-serif block text-xl tracking-widest text-gold-200 group-hover:text-gold-400 transition-colors duration-300">
                MATAYA RESORT
              </span>
              <span className="text-[9px] block uppercase tracking-[0.25em] text-white/60 -mt-1 font-sans">
                {UI_TRANSLATIONS[lang].brandSub}
              </span>
            </div>
          </button>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-8">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleScrollTo(item.id)}
                    className={`relative py-1 text-sm uppercase tracking-widest transition-colors duration-300 cursor-pointer ${
                      activeSection === item.id
                        ? 'text-gold-500 font-medium'
                        : 'text-white/80 hover:text-gold-300'
                    }`}
                  >
                    {item.label}
                    {activeSection === item.id && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gold-500"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            {/* Language Switcher */}
            <div className="h-6 w-px bg-white/20" />
            <div className="flex bg-navy-950/60 border border-gold-500/20 rounded p-0.5 overflow-hidden">
              <button
                onClick={() => setLang('en')}
                className={`px-2 py-0.5 text-[9px] tracking-wider uppercase font-semibold transition-all duration-300 rounded-sm cursor-pointer ${
                  lang === 'en' ? 'bg-gold-500 text-navy-900 shadow' : 'text-white/65 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('am')}
                className={`px-2 py-0.5 text-[9px] tracking-wider uppercase font-semibold transition-all duration-300 rounded-sm cursor-pointer ${
                  lang === 'am' ? 'bg-gold-500 text-navy-900 shadow' : 'text-white/65 hover:text-white'
                }`}
              >
                አማ
              </button>
            </div>

            {/* My Booking Trigger */}
            <div className="h-6 w-px bg-white/20" />

            <button
              onClick={onOpenBookings}
              className="relative flex items-center gap-2 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-navy-900 hover:scale-105 active:scale-95 transition-all duration-300 px-5 py-2 rounded font-sans text-xs uppercase tracking-widest font-semibold shadow-md shadow-gold-500/10 cursor-pointer"
            >
              <CalendarDays className="w-4 h-4" />
              <span>{UI_TRANSLATIONS[lang].reservations}</span>
              {bookingCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shadow border border-navy-900"
                >
                  {bookingCount}
                </motion.span>
              )}
            </button>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex items-center gap-4 lg:hidden">
            {/* Quick language toggle for mobile */}
            <button
              onClick={() => setLang(lang === 'en' ? 'am' : 'en')}
              className="text-[10px] bg-navy-950 px-2 py-1 rounded border border-gold-500/20 text-gold-400 hover:text-gold-200 transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'አማ' : 'EN'}
            </button>

            {/* Quick reservations trigger */}
            <button
              onClick={onOpenBookings}
              className="relative p-2 rounded text-white hover:text-gold-400 duration-300 cursor-pointer"
              aria-label="Reservations Dashboard"
            >
              <CalendarDays className="w-5 h-5" />
              {bookingCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] font-bold shadow border border-navy-900">
                  {bookingCount}
                </span>
              )}
            </button>

            {/* Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded text-white hover:text-gold-400 hover:bg-white/5 transition-colors duration-300 cursor-pointer"
              aria-label="Toggle Mobile Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-navy-950/80 backdrop-blur-sm lg:hidden"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-80 h-full bg-navy-900 shadow-2xl z-40 border-l border-gold-500/10 p-8 flex flex-col justify-between lg:hidden"
            >
              <div className="mt-16">
                <span className="font-serif block text-2xl tracking-widest text-gold-200 border-b border-gold-500/10 pb-4 mb-8">
                  {UI_TRANSLATIONS[lang].directory}
                </span>
                <ul className="flex flex-col gap-6">
                  {menuItems.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => handleScrollTo(item.id)}
                        className={`w-full text-left py-2 text-lg font-serif uppercase tracking-wider transition-colors duration-300 cursor-pointer ${
                          activeSection === item.id
                            ? 'text-gold-500 font-semibold pl-2 border-l border-gold-500'
                            : 'text-white/80 hover:text-gold-300'
                        }`}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>

                {/* Localized Language selection buttons for mobile inside directory */}
                <div className="mt-8 border-t border-gold-500/10 pt-6">
                  <span className="text-[10px] text-white/40 block mb-3 tracking-widest uppercase">Select Language / ቋንቋ ይምረጡ</span>
                  <div className="inline-flex bg-navy-950 rounded p-1 border border-gold-500/10">
                    <button
                      onClick={() => { setLang('en'); setIsOpen(false); }}
                      className={`px-4 py-1.5 text-xs font-semibold tracking-wider transition-all duration-300 rounded ${
                        lang === 'en' ? 'bg-gold-500 text-navy-900' : 'text-white/60 hover:text-white'
                      }`}
                    >
                      English
                    </button>
                    <button
                      onClick={() => { setLang('am'); setIsOpen(false); }}
                      className={`px-4 py-1.5 text-xs font-semibold tracking-wider transition-all duration-300 rounded ${
                        lang === 'am' ? 'bg-gold-500 text-navy-900' : 'text-white/60 hover:text-white'
                      }`}
                    >
                      አማርኛ
                    </button>
                  </div>
                </div>
              </div>

               {/* Drawer Footer Actions */}
              <div className="flex flex-col gap-4 border-t border-gold-500/10 pt-6">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenBookings();
                  }}
                  className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-navy-900 transition-all duration-300 py-3 rounded font-sans text-xs uppercase tracking-widest font-semibold cursor-pointer"
                >
                  <CalendarDays className="w-4 h-4" />
                  <span>{UI_TRANSLATIONS[lang].myReservations}</span>
                </button>
                <div className="text-[10px] text-white/40 text-center tracking-widest">
                  © {new Date().getFullYear()} MATAYA RESORT
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
