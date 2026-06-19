/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Award, Flame, Smile, CheckCircle, Clock } from 'lucide-react';
import kurkufaImg from '../assets/images/konso_traditional_food_1781772475467.jpg';
import chekaImg from '../assets/images/konso_traditional_beverage_1781772496262.jpg';
import villageBg from '../assets/images/konso_village_bg_1781773160022.jpg';

interface FoodsSectionProps {
  lang: 'en' | 'am';
}

export default function FoodsSection({ lang }: FoodsSectionProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'food' | 'drink'>('all');

  const tabs = {
    en: [
      { id: 'all', label: 'Complete Menu' },
      { id: 'food', label: 'Traditional Platters' },
      { id: 'drink', label: 'Heritage Beverages' },
    ],
    am: [
      { id: 'all', label: 'ሙሉ ዝርዝር' },
      { id: 'food', label: 'ባህላዊ ምግቦች' },
      { id: 'drink', label: 'የባህል መጠጦች' },
    ],
  };

  const FOOD_ITEMS = [
    {
      id: 'food-1',
      category: 'food',
      name: lang === 'en' ? 'Kurkufa (ኩርኩፋ)' : 'የኮንሶ ኩርኩፋ',
      subtitle: lang === 'en' ? 'The Terrace Staple' : 'የእርከኖቹ ዋነኛ ምግብ',
      description: lang === 'en' 
        ? 'A revered, highly nutritious ancestral culinary icon of Konso. Crafted from hand-rolled, soft-steamed dumplings of maize and sorghum grains, carefully massaged and boiled alongside fresh, nutrient-rich Moringa (Shifara) greens and aromatic dry-stone herbs.'
        : 'በኮንሶ ትልቅ ክብር የሚሰጠውና እጅግ አልሚ የሆነ አንጋፋ የባህል ምግብ። በእጅ ከተንከባለሉና በንፋስ በእንፋሎት ከበሰሉ የበቆሎና የማሽላ ጥራጥሬዎች ተዘጋጅቶ፣ ትኩስ ባልሆኑና በቫይታሚን የበለፀጉ የቆንጆ የሞሪንጋ (ሽፋራ) ቅጠሎች እና ጥሩ መዓዛ ካላቸው ቅመማ ቅመሞች ጋር ተቀላቅሎ የሚቀርብ።',
      benefits: lang === 'en' 
        ? ['Rich in iron and fiber', 'Prepared of 100% organic local grains', 'Cooked with Shifara natural leaves']
        : ['በአይረንና ፋይበር የበለፀገ', 'ከ100% ኦርጋኒክ የአገር ውስጥ እህል የተሰራ', 'ከላቁ የሽፋራ ቅጠሎች ጋር የተበሰለ'],
      preparationTime: lang === 'en' ? '45 Mins Cook' : 'በ45 ደቂቃ የሚዘጋጅ',
      image: kurkufaImg,
      badge: lang === 'en' ? 'Staple Masterpiece' : 'ታዋቂው ምግብ',
      glowColor: 'from-emerald-500/10 to-gold-500/5',
    },
    {
      id: 'food-2',
      category: 'drink',
      name: lang === 'en' ? 'Cheka / Chaka (ቼካ / ጫቃ)' : 'ቼካ (ጫቃ)',
      subtitle: lang === 'en' ? 'Elixir of Strength' : 'የብርታት እና የጤና ምንጭ',
      description: lang === 'en'
        ? 'The iconic, refreshing cereal-based masterwork brewed in Konso. Perfectly fermented thick beverage prepared from wholesome roasted sorghum, germinated barley, and maize flour. High in stamina-replenishing minerals, served cold in a polished, locally carved dry Calabash gourd.'
        : 'በኮንሶ ዞን በባህል የሚጠመቅ ልዩ የሚያነቃቃና የሚያበረታታ ወፍራም መጠጥ። ከተመረጡ የተቆሉ የማሽላና የበቆሎ ዱቄቶች እና ብቅል በተገቢው ሁኔታ ተብላልቶ የሚዘጋጅ። ጥንካሬን የሚሰጡ ማዕድናት የያዘ ሲሆን፣ በተወለወለና በባህል በተቀረጸ ቅል (Calabash) ቀዝቅዞ ለእንግዶች ይቀርባል።',
      benefits: lang === 'en' 
        ? ['Natural electrolyte booster', 'Probiotic rich digestive ease', 'Zero chemical additives']
        : ['የተፈጥሮ ጉልበት ሰጪ', 'ለሆድ መፈጨት ጠቃሚ ፕሮባዮቲክስ', 'ምንም ዓይነት ኬሚካል ያልተጨመረበት'],
      preparationTime: lang === 'en' ? 'Fermented Craft' : 'በባህል የተጠመቀ',
      image: chekaImg,
      badge: lang === 'en' ? 'Sought-After Brew' : 'ተፈላጊው መጠጥ',
      glowColor: 'from-amber-600/10 to-gold-500/5',
    },
    {
      id: 'food-3',
      category: 'food',
      name: lang === 'en' ? 'Dama Stew (ዳማ)' : 'የዳማ ወጥ',
      subtitle: lang === 'en' ? 'Legume Infusion' : 'የጥራጥሬዎችና የቅጠል ውህድ',
      description: lang === 'en'
        ? 'A delicious, slow-simmering high-protein creation consisting of dry-farmed heritage beans, organic peas, and whole maize kernels, seasoned with cold-pressed local mountain oils and fresh wild leefa leaves. A phenomenal companion to our fresh-caught highland fish.'
        : 'ልዩ ጣዕም ያለውና ቀስ ብሎ የሚበስል ከፍተኛ ፕሮቲን ያለው ባህላዊ ምግብ። በአከባቢው በሚበቅሉ የባህል ባቄላዎች፣ አተር እና ሙሉ የበቆሎ ፍሬዎች ተዘጋጅቶ፣ ቀዝቃዛ አረንጓዴ የድንጋይ እርከን ዘይትና ትኩስ የጫካ ቅጠሎች ተጨምሮበት የሚቀርብ ምርጥ ወጥ።',
      benefits: lang === 'en' 
        ? ['Plant-based protein powerhouse', 'Slowly simmered on hand-fired clay pots', 'Harvested directly from local terraces']
        : ['የእጽዋት ፕሮቲን ማከማቻ', 'በባህላዊ የሸክላ ድስት በእሳት የበሰለ', 'በአከባቢው እርከኖች ላይ በቀጥታ የተሰበሰበ'],
      preparationTime: lang === 'en' ? 'Slow Simmered' : 'ቀስ ብሎ የበሰለ',
      image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',
      badge: lang === 'en' ? 'Heritage Stew' : 'ባህላዊ ወጥ',
      glowColor: 'from-red-500/5 to-gold-500/5',
    },
    {
      id: 'food-4',
      category: 'drink',
      name: lang === 'en' ? 'Shifara Forest Tea (ሽፋራ ሻይ)' : 'የሽፋራ ሞሪንጋ ሻይ',
      subtitle: lang === 'en' ? 'Antioxidant Nectar' : 'የጤና እና ረጅም እድሜ ቅጠል',
      description: lang === 'en'
        ? 'A pure and restorative botanical infusion brewed using hand-selected leaves of the Konso Moringa tree ("The Miracle Tree"). Harvested at dawn from our organic resort gardens, lightly sun-dried, and steeped with wild highlands ginger and raw organic forest honey.'
        : 'የኮንሶ ሞሪንጋ ዛፍ ("ድንቅ ዛፍ") ትኩስ ቅጠሎችን በመቀጠፍ የሚዘጋጅ ተፈጥሯዊና በሽታ የመከላከል አቅምን የያዘ ሻይ። በማለዳ ከሪዞርቱ ኦርጋኒክ የአትክልት ስፍራ ተለቅሞ፣ በፀሐይ ከደረቀ በኋላ ከጫካ ዝንጅብልና ከቤት ውስጥ ሰርቶ ከተመረተ የማር ቀፎ ማር ጋር ተፈልቶ የሚቀርብ።',
      benefits: lang === 'en' 
        ? ['High concentration of nutrients', 'Deep immune support', 'Served warm with organic forest honey']
        : ['እጅግ ከፍተኛ የንጥረ-ነገር ክምችት', 'የሰውነት መከላከያ አቅምን ያጠናክራል', 'ከላቀ ኦርጋኒክ የማር ቀፎ ማር ጋር ይቀርባል'],
      preparationTime: lang === 'en' ? 'Restful Infusion' : 'ትኩስ ሻይ',
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
      badge: lang === 'en' ? 'Elixir of Well-being' : 'የጤና መጠጥ',
      glowColor: 'from-emerald-500/10 to-gold-500/5',
    }
  ];

  const filteredItems = activeTab === 'all' 
    ? FOOD_ITEMS 
    : FOOD_ITEMS.filter(item => item.category === activeTab);

  const titleText = lang === 'en' ? 'Traditional Konso Gastronomy' : 'የኮንሶ የባህል ምግቦች ጠረጴዛ';
  const subTitleText = lang === 'en' ? 'ORGANIC HERITAGE CUISINE' : 'ንጹህ ኦርጋኒክ ባህላዊ ምግቦች';
  const descText = lang === 'en'
    ? 'At Mataya Resort, we celebrate the UNESCO-registered cultural heritage of Konso not just through dry-stone architecture, but through taste. Indulge in our beautifully prepared local foods and beverages sourced directly from the terraced organic farms surrounding our gardens.'
    : 'በማታያ ሪዞርት፣ በተባበሩት መንግስታት (UNESCO) የተመዘገበውን የኮንሶን ባህላዊ ቅርስ በድንጋይ እርከኖች ብቻ ሳይሆን በምግብ ጣዕምም እናከብራለን። ከሪዞርቱ አትክልት ቦታዎች እና ዙሪያ ካሉት እርከኖች በቀጥታ በሚሰበሰቡ ትኩስ ሰብሎች የተዘጋጁ ባህላዊ ምግቦች እና መጠጦችን ቀምሰው ይርኩ።';

  const noteTitleText = lang === 'en' ? 'THE LEGACY OF SHIFARA (MORINGA)' : 'የሽፋራ (ሞሪንጋ) ታላቅ እሴት';
  const noteDescText = lang === 'en'
    ? 'For centuries, the Konso people have cultivated Moringa Stenopetala (locally known as Shifara / "The Miracle Tree") along their stone terraces. Visited for its exceptional nutritional value and therapeutic health benefits, Shifara remains the heart of Konso’s culinary identity—featured in almost every dish served fresh in our Aurelia Dining Room.'
    : 'ለዘመናት የኮንሶ ህዝብ ሞሪንጋን (ሽፋራ/ "ድንቅ ዛፍ") በድንጋይ እርከኖች ላይ ሲያለማ ቆይቷል። በምግብ አልሚነቱ እና ለጤና በሚሰጠው ከፍተኛ ጥቅም የሚታወቀው ሽፋን የኮንሶ ባህላዊ ወግ እምብርት ነው። ይህን አስደናቂ አልሚ ምግብ በአዩሬሊያ የምግብ አዳራሻችን ውስጥ እጅግ በሚያምር የአቀራረብ ጥበብ እናቀርባለን።';

  return (
    <section id="dining-heritage" className="py-24 md:py-32 bg-gold-50/70 text-navy-950 overflow-hidden relative border-t border-gold-500/15">
      {/* Authentic Konso Village Background image setting */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0">
        <img
          src={villageBg}
          alt="Traditional Konso Terraced Village Background"
          className="w-full h-full object-cover opacity-20 filter saturate-[85%] sepia-[10%]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gold-50/95 via-gold-50/90 to-gold-50/95" />
      </div>

      {/* Decorative Traditional Terraced Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-200/15 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-100/15 rounded-full blur-[130px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header Title Grid (Big and attractive size) */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-3xl">
            <span className="text-gold-700 uppercase tracking-[0.25em] font-sans text-xs font-bold block mb-3">
              {subTitleText}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-navy-900 tracking-tight leading-tight">
              {titleText}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-amber-500 mt-6 rounded-full" />
          </div>
          <div className="max-w-lg">
            <p className="text-sm md:text-base text-navy-900/70 font-light leading-relaxed">
              {descText}
            </p>
          </div>
        </div>

        {/* Dynamic Category Switcher */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex bg-white/70 p-1.5 border border-gold-500/15 rounded-xl shadow-md backdrop-blur-sm">
            {tabs[lang].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-2.5 rounded-lg text-xs md:text-sm uppercase tracking-wider font-extrabold transition-all duration-300 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-navy-900 text-gold-200 shadow-lg scale-105'
                    : 'text-navy-900/60 hover:text-navy-900 hover:bg-gold-500/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Grid of Local Foods */}
        <motion.div 
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14 mb-24"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                key={item.id}
                className={`bg-white border border-gold-500/10 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group flex flex-col md:flex-row h-full relative`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.glowColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                {/* Left: Image Chamber */}
                <div className="w-full md:w-1/2 h-64 md:h-auto relative overflow-hidden shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent md:hidden" />
                  
                  {/* Badge */}
                  <span className="absolute top-4 left-4 bg-navy-950/90 text-gold-300 text-[9px] uppercase tracking-widest font-extrabold px-3 py-1.5 rounded-full border border-gold-500/35 shadow-lg">
                    {item.badge}
                  </span>
                </div>

                {/* Right: Text Information Area */}
                <div className="p-8 md:p-10 flex flex-col justify-between flex-1 relative z-10">
                  <div className="space-y-4">
                    <div className="flex items-center gap-1.5 text-gold-700 text-xs tracking-wider uppercase font-bold">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{item.preparationTime}</span>
                    </div>

                    <div>
                      <h3 className="font-serif text-2xl text-navy-900 group-hover:text-gold-700 duration-300 leading-tight">
                        {item.name}
                      </h3>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-navy-900/40 font-semibold mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>

                    <p className="text-xs md:text-sm text-navy-900/70 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Bullet points for nutritious highlights */}
                  <div className="mt-6 pt-5 border-t border-gold-500/10 space-y-2">
                    {item.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="text-[11px] text-navy-900/80 font-medium">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Feature Heritage Block: The Story of Shifara (Attractive Banner Layout) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-navy-950 text-white rounded-3xl p-8 md:p-14 border border-gold-500/25 relative overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center gap-10"
        >
          {/* Subtle glow filters */}
          <div className="absolute top-0 left-0 w-80 h-80 bg-gold-400/5 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none" />

          {/* Icon visual container */}
          <div className="p-6 bg-navy-900 border border-gold-500/20 rounded-2xl flex relative shadow-inner shrink-0 lg:scale-110">
            <Leaf className="w-12 h-12 text-gold-400 rotate-12 animate-pulse" />
            <Award className="w-6 h-6 text-emerald-400 absolute -top-1 -right-1 bg-navy-950 p-1 rounded-full border border-gold-500/25" />
          </div>

          {/* Description */}
          <div className="flex-1 space-y-4 text-center lg:text-left">
            <span className="text-gold-400 uppercase tracking-[0.35em] text-[10px] font-extrabold font-sans block">
              {lang === 'en' ? 'CULTURAL HERITAGE STEWARDSHIP' : 'ታሪካዊ የባህል አጠባበቅ ኩራት'}
            </span>
            <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl text-gold-200 tracking-tight leading-tight">
              {noteTitleText}
            </h3>
            <p className="text-xs md:text-sm text-white/70 font-light leading-relaxed max-w-4xl">
              {noteDescText}
            </p>
          </div>

          {/* Fun review badge */}
          <div className="px-5 py-4 bg-navy-900/60 border border-gold-500/10 rounded-xl flex items-center gap-3 shrink-0">
            <Flame className="w-6 h-6 text-amber-500 animate-bounce" />
            <div className="text-left font-sans">
              <span className="text-[10px] block opacity-50 uppercase tracking-widest leading-none">Highland Dining</span>
              <span className="text-xs block font-bold text-gold-300 mt-1">100% Traditional</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
