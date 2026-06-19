/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Scaling, Star, ArrowRight } from 'lucide-react';
import { LOCALIZED_ROOMS_DATA, UI_TRANSLATIONS } from '../data/translations';
import { Room } from '../types';

interface RoomsSectionProps {
  onSelectRoom: (room: Room) => void;
  lang: 'en' | 'am';
}

export default function RoomsSection({ onSelectRoom, lang }: RoomsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Standard', 'Deluxe', 'Family', 'Suite'];

  const roomsSource = LOCALIZED_ROOMS_DATA[lang];

  const filteredRooms = selectedCategory === 'All'
    ? roomsSource
    : roomsSource.filter(room => room.category === selectedCategory);

  const getCategoryLabel = (category: string) => {
    if (category === 'All') return UI_TRANSLATIONS[lang].allCategories;
    return category;
  };

  return (
    <section id="rooms" className="py-24 md:py-32 bg-white relative">
      {/* Decorative vector background accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold-50/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-navy-50/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold-600 uppercase tracking-[0.3em] font-sans text-xs font-semibold block mb-2">
            {UI_TRANSLATIONS[lang].roomsSub}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-tight mb-4">
            {UI_TRANSLATIONS[lang].roomsTitle}
          </h2>
          <p className="text-sm text-navy-900/60 font-light leading-relaxed">
            {UI_TRANSLATIONS[lang].roomsDesc}
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded font-sans text-xs uppercase tracking-wider font-semibold border transition-all duration-300 pointer-events-auto cursor-pointer ${
                selectedCategory === category
                  ? 'bg-navy-900 border-navy-900 text-gold-400 shadow-md shadow-navy-900/10'
                  : 'bg-transparent border-gold-500/20 text-navy-900/80 hover:text-navy-900 hover:border-gold-500'
              }`}
            >
              {getCategoryLabel(category)}
            </button>
          ))}
        </div>

        {/* Room Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredRooms.map((room) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                key={room.id}
                className="group bg-gold-50/30 rounded-xl overflow-hidden border border-gold-500/10 shadow-lg hover:shadow-2xl hover:border-gold-500/30 transition-all duration-500 flex flex-col h-full"
              >
                {/* Image Container with Hover Zoom */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating Price Badge */}
                  <div className="absolute top-4 right-4 bg-navy-900/90 backdrop-blur-md px-4 py-2 border border-gold-500/25 rounded text-white shadow-md">
                    <span className="font-serif text-lg md:text-xl text-gold-300 font-semibold">${room.price}</span>
                    <span className="text-[10px] uppercase font-sans text-white/60 tracking-wider block -mt-1">{UI_TRANSLATIONS[lang].perNight}</span>
                  </div>
                  {/* Category overlay */}
                  <div className="absolute bottom-4 left-4 bg-gold-500 text-navy-900 px-3 py-1 rounded text-[10px] uppercase font-sans tracking-widest font-bold">
                    {room.category}
                  </div>
                </div>

                {/* Info Container */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Header: Title & Rating */}
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <h3 className="font-serif text-xl md:text-2xl text-navy-900 group-hover:text-gold-700 transition-colors duration-300">
                        {room.name}
                      </h3>
                      <div className="flex items-center gap-1 shrink-0">
                        <Star className="w-4 h-4 fill-gold-500 text-gold-500" />
                        <span className="font-mono text-xs font-bold text-navy-900">{room.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    {/* Room Metadata */}
                    <div className="flex gap-4 mb-4 border-b border-gold-500/10 pb-4">
                      <span className="flex items-center gap-1.5 text-xs text-navy-900/60 font-sans">
                        <Scaling className="w-4 h-4 text-gold-600" />
                        {room.size}
                      </span>
                      <span className="w-px h-4 bg-gold-200" />
                      <span className="flex items-center gap-1.5 text-xs text-navy-900/60 font-sans">
                        <Users className="w-4 h-4 text-gold-600" />
                        {room.maxOccupancy} {UI_TRANSLATIONS[lang].maxGuests}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-xs md:text-sm text-navy-900/70 font-light leading-relaxed mb-6">
                      {room.description}
                    </p>

                    {/* Room Amenities list */}
                    <div className="flex flex-wrap gap-1.5 mb-8">
                      {room.amenities.map((amenity, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded bg-navy-950/[0.04] border border-gold-500/10 text-[10px] text-navy-900/70 font-sans tracking-tight"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-gold-500/10">
                    <button
                      onClick={() => onSelectRoom(room as any)}
                      className="w-full flex items-center justify-center gap-2 border-2 border-navy-900 group-hover:bg-navy-900 group-hover:text-gold-400 text-navy-900 hover:text-gold-400 group-hover:text-gold-300 font-sans text-xs uppercase tracking-widest font-bold py-3.5 px-6 rounded-lg transition-all duration-300 pointer-events-auto cursor-pointer"
                    >
                      <span>{UI_TRANSLATIONS[lang].bookSanctuaryBtn}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
