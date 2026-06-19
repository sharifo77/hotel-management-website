/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Room, HotelService, GalleryItem, Review } from '../types';
import room204Img from '../assets/images/konso_luxury_room_204_1781773939200.jpg';

export const UI_TRANSLATIONS = {
  en: {
    // Navbar
    brandSub: 'KONSO ZONE',
    reservations: 'Reservations',
    directory: 'DIRECTORY',
    myReservations: 'My Reservations',
    allRights: 'ALL WORLDWIDE RIGHTS PRESERVED.',
    privacy: 'Privacy Clauses',
    terms: 'Terms of Occupancy',
    
        // Quick Links Labels
    home: 'Home',
    about: 'About Us',
    rooms: 'Rooms',
    services: 'Services',
    dining: 'Gastronomy',
    gallery: 'Gallery',
    contact: 'Contact',
    
    // Hero Section
    pinnacle: 'Pinnacle of Elite Hospitality',
    experienceLuxury: 'Experience Luxury',
    andComfort: 'and Comfort',
    heroSub: 'Nestled amidst the beautiful stone terraces of Konso Zone, Mataya Resort merges timeless cultural grandeur with ultra-luxurious guest spaces, bespoke wellness sanctuaries, and award-winning dining.',
    bookSanctuary: 'Book Your Sanctuary',
    exploreRooms: 'Explore Rooms',
    scrollDiscover: 'SCROLL TO DISCOVER',

    // About Us
    aboutSub: 'DISCOVER OUR LEGACY',
    aboutTitleLine1: 'Crafting Timeless',
    aboutTitleLine2: 'Refined Encounters',
    aboutDesc1: 'Founded on the pillars of impeccable service, architectural majesty, and local cultural heritage, Mataya Resort has served as the preferred haven for international visitors, cultural explorers, and artists alike. Our storied address in Konso Zone offers more than lodging—it provides curated masterpieces of mountain ease.',
    aboutDesc2: 'At our core is a devotion to Anticipatory Service—matching guest needs before they are ever expressed. We recognize each visitor as a distinct individual deserving of highly custom-tailored environments and unparalleled peace of mind.',
    ourMission: 'Our Mission',
    missionDesc: 'To deliver highly personalized, seamless, and luxury resort stays that inspire rejuvenation and deep well-being.',
    ourCommitment: 'Our Commitment',
    commitmentDesc: 'Sustaining uncompromising privacy, absolute safety standards, and eco-conscious highland terrace stewardship.',
    established: 'ESTABLISHED SINCE 2018 E.C.',
    legacyHospitality: 'Exceptional Legacy of Perfect Hospitality.',
    managerTitle: 'MEET OUR GENERAL MANAGER',
    managerDesc: 'Dedicated to absolute excellence and traditional Konso hospitality alignment.',
    managerQuote: '"At Mataya Resort, we combine the majestic stone-carved heritage of Konso with ultra-luxury standards to create an unforgettable sanctuary for your spirit. We look forward to welcoming you home."',

    // Rooms Section
    roomsSub: 'ACCOMMODATIONS',
    roomsTitle: 'Rooms & Sanctuary Suites',
    roomsDesc: 'Quietly indulgent, elegantly designed quarters constructed to optimize mountain cross breezes, soft natural lighting, and elite sleep comfort.',
    perNight: 'per night',
    maxGuests: 'Guests',
    bookSanctuaryBtn: 'Book Sanctuary',
    allCategories: 'All',

    // Services Section
    servicesSub: 'RESORT ENJOYMENTS',
    servicesTitle: 'Bespoke Services & Amenities',
    servicesDesc: 'Every convenience curated to perfection, from sunset highland dining elements to unthrottled fiber networks and around-the-clock bespoke travel.',

    // Gallery Section
    gallerySub: 'VISUAL LOOKBOOK',
    galleryTitle: 'A Glimpse of Serenity',
    galleryDesc: 'Scroll through our high-contrast captures detailing premium fine dining assemblies, soft-lit bed suites, and absolute highland skyline relaxations.',
    visualLobby: 'Grand Portals',
    visualDining: 'Cuisine Venues',
    visualWellness: 'Wellness Spaces',
    visualRoom: 'Guest Sanctums',
    artGallery: 'ART GALLERY',
    categoryLabel: 'Category',

    // Testimonial Section
    reviewSub: 'GUEST EXPERIENCES',

    // Contact Section
    contactSub: 'REACH OUT TO US',
    contactTitleLine1: 'Connect With Our',
    contactTitleLine2: 'Concierge Desk',
    contactDesc: 'Have specific room suite expectations, dietary boundaries, or arranging structured conference gatherings? Message us, and an elite guest guide will respond inside 2 business hours.',
    locationLabel: 'RESORT LOCATION',
    locationValue: 'Mataya Stone Hills Road, Konso Zone, Southern Ethiopia',
    telephonyLabel: 'DIRECT TELEPHONY',
    phoneValue: '+251 46 555-5000 (Concierge Desk)',
    phoneToll: 'Toll Free: +251 (800) MATAYA',
    emailLabel: 'EMAIL ADVISORS',
    emailValue: 'concierge@matayaresort.com',
    emailToll: 'Inquiries: booking@matayaresort.com',
    contactHours: 'Available 24/7/365 • Konso, Ethiopia',
    inquireTitle: 'Inquire Online',
    fullNameLabel: 'Full Name',
    emailAddressLabel: 'Email Address',
    phoneLabel: 'Phone Number',
    subjectLabel: 'Subject',
    messageLabel: 'Message Particulars',
    messagePlaceholder: 'How may our concierge curate your upcoming highlands stay at Mataya Resort?',
    transmitting: 'Transmitting Message...',
    sendInquiry: 'Send Inquiry',
    successTitle: 'Connection Successful!',
    successDesc: 'Your inquiry transaction has been dispatched cleanly to our beachside concierge logs. Check your email inbox for confirmation metrics.',
    inquireAgain: 'Inquire Again',
    nameValidation: 'Name must be at least 3 characters.',
    emailValidation: 'Provide a valid email address.',
    phoneValidation: 'Phone Number is required.',
    subjectValidation: 'Subject is required.',
    messageValidation: 'Message must be at least 10 characters long.',

    // Booking Modal
    reservationWizard: 'RESERVATION WIZARD',
    bookingConfirmed: 'BOOKING CONFIRMED',
    stepDates: 'DATES & SIZES',
    stepGuest: 'GUEST DETAILS',
    stepReview: 'REVIEW SENT',
    preferredSanctuary: 'Preferred Sanctuary',
    capacityGuests: 'Capacity',
    checkinDate: 'Check-In Date',
    checkoutDate: 'Check-Out Date',
    totalGuests: 'Total Guest Count',
    durationSummary: 'Duration Pricing Summary',
    totalEstimated: 'Total Estimated',
    registerName: 'Full Register Name',
    specialRequests: 'Special Requests (Optional)',
    specialRequestsHelper: 'We aim to honor and verify requested items upon arrival.',
    previewTitle: 'ALMOST THERE • PREVIEW SUMMARY',
    assignedQuarters: 'Assigned Quarters',
    totalNights: 'Total Nights',
    checkedInAt: 'Check-in at 14:00 PM',
    checkedOutAt: 'Check-out at 11:00 AM',
    leadTraveler: 'Lead Traveler details',
    taxesIncluded: 'Taxes & Resort Fees Included',
    standardBilling: 'Standard Billing',
    finalCost: 'Final Aggregate Cost',
    successWizardTitle: 'Reservation Confirmed!',
    successWizardSub: 'A confirmation check-packet has been compiled for your transit.',
    ticketPass: 'Luxury Sanctuary Pass',
    invoiceLabel: 'INVOICE NUMBER',
    back: 'Back',
    continue: 'Continue',
    guarantee: 'Guarantee Booking',
    dashboardBtn: 'Access My Dashboard',

    // Bookings Drawer
    reservationsHub: 'RESERVATIONS HUB',
    checkoutTitle: 'Management & Digital Check-In',
    totalBilling: 'Resort Billing',
    timelineSchedules: 'Timeline Schedules',
    activeBookingsCount: 'Active Bookings',
    noRegisteredReserves: 'No Registered Reserves Found',
    noReservesHelper: 'Choose a sanctuary in our Room catalog to book and register.',
    checkedInBadge: 'Checked-In',
    confirmedBadge: 'Confirmed',
    expressCheckin: 'Express Check-In',
    cardCleared: 'Card Cleared',
    drawerHelper: 'Check-in gates unlock 24 hours prior to calendar arrival. Online check-in registers you for express key collection.',
    cancelConfirm: 'Are you strictly certified to dismantle this room reservation? This action is irrevocable.'
  },
  am: {
    // Navbar
    brandSub: 'የኮንሶ ዞን',
    reservations: 'ቦታ ማስያዣዎች',
    directory: 'ማውጫ',
    myReservations: 'የእኔ ቦታ ማስያዣዎች',
    allRights: 'መብቱ በህግ የተጠበቀ ነው።',
    privacy: 'የግላዊነት ደንቦች',
    terms: 'የመኖሪያ ውሎች',
    
    // Quick Links Labels
    home: 'መነሻ',
    about: 'ስለ እኛ',
    rooms: 'ክፍሎች',
    services: 'አገልግሎቶች',
    dining: 'ባህላዊ ምግቦች',
    gallery: 'ፎቶዎች',
    contact: 'ያግኙን',
    
    // Hero Section
    pinnacle: 'የላቀ የእንግዳ ተቀባይነት ማዕከል',
    experienceLuxury: 'ቅንጦትን ያግኙ',
    andComfort: 'እና ምቾት',
    heroSub: 'በውቧ የኮንሶ ዞን የድንጋይ እርከኖች መካከል የሚገኘው ማታያ ሪዞርት ዘመናትን የተሻገረ ባህላዊ ግርማን ከከፍተኛ ቅንጦት፣ ልዩ የጤና መጠበቂያ ስፍራዎች እና ተሸላሚ የምግብ አቅርቦቶች ጋር ያዋህዳል።',
    bookSanctuary: 'የእረፍት ቦታዎን ያስይዙ',
    exploreRooms: 'ክፍሎችን ያስሱ',
    scrollDiscover: 'ለመፈለግ ወደ ታች ይሸብልሉ',

    // About Us
    aboutSub: 'ታሪካችንን ይወቁ',
    aboutTitleLine1: 'ዘመን የማይሽረው',
    aboutTitleLine2: 'ልዩ ትውስታዎችን መፍጠር',
    aboutDesc1: 'በጥሩ አገልግሎት፣ በስነ-ህንፃ ግርማ እና በአካባቢያዊ ባህላዊ ቅርስ ላይ የተመሰረተው ማታያ ሪዞርት ለአለም አቀፍ ጎብኚዎች፣ ባህል አሳሾች እና አርቲስቶች ተመራጭ መጠለያ ሆኖ አገልግሏል። በኮንሶ ዞን የሚገኘው ታሪካዊ ቦታችን ከመጠለያ በላይ ያቀርባል—የተራራ ላይ ምቾት ድንቅ ስራዎችን ያበረክታል።',
    aboutDesc2: 'ዋናው ዓላማችን የእንግዶችን ፍላጎት አስቀድሞ ማሟላት ነው። እያንዳንዱን ጎብኚ ልዩ እንክብካቤ እና አስተማማኝ የአእምሮ ሰላም የሚገባው ግለሰብ አድርገን እንቀበላለን።',
    ourMission: 'ራዕያችን',
    missionDesc: 'እድሳትን እና ጥልቅ ጤንነትን የሚያረጋግጡ ልዩ፣ እንከን የለሽ እና የቅንጦት ሪዞርት ቆይታዎችን ማቅረብ።',
    ourCommitment: 'ቃላችን',
    commitmentDesc: 'ፍጹም ግላዊነትን፣ ጥብቅ የደህንነት መስፈርቶችን እና ለአካባቢ ጥበቃ ተስማሚ የሆነ የተራራ እርከን እንክብካቤን ማስቀጠል።',
    established: 'ከ2018 ዓ.ም ጀምሮ የተቋቋመ',
    legacyHospitality: 'ታላቅ እሴት ያለው ፍጹም እንግዳ ተቀባይነት።',
    managerTitle: 'የሪዞርቱን ስራ አስኪያጅ ያግኙ',
    managerDesc: 'ለላቀ ጥራት እና ለኮንሶ ባህላዊ እንግዳ ተቀባይነት ታላቅ እሴት የቆመ።',
    managerQuote: '"በማታያ ሪዞርት የኮንሶን ታሪካዊ የድንጋይ እርከን ቅርስ ከላቁ ዘመናዊ የቅንጦት ደረጃዎች ጋር በማጣመር ለአእምሮዎና ለሰውነትዎ የሚሆን ልዩ መረጋጋትን እንፈጥራለን። ወደ ማረፊያዎ በደስታ እንቀበልዎታለን።"',

    // Rooms Section
    roomsSub: 'መስተንግዶዎች',
    roomsTitle: 'ክፍሎች እና ልዩ ስዊቶች',
    roomsDesc: 'የተራራ ነፋሻማ አየርን፣ የተፈጥሮ ብርሃንን እና ከፍተኛ የእንቅልፍ ምቾትን ለመስጠት ታስበው የተሰሩ ልዩ ክፍሎች።',
    perNight: 'በአንድ ሌሊት',
    maxGuests: 'እንግዶች',
    bookSanctuaryBtn: 'ክፍል ያስይዙ',
    allCategories: 'ሁሉም',

    // Services Section
    servicesSub: 'የሪዞርቱ መዝናኛዎች',
    servicesTitle: 'ልዩ አገልግሎቶች እና መገልገያዎች',
    servicesDesc: 'ከተራራ ላይ የምግብ ዝግጅት እስከ ፈጣን የኢንተርኔት ግንኙነት እና የChauffeur የጉዞ አገልግሎት ድረስ ሁሉም አገልግሎቶች በአግባቡ ተደራጅተዋል።',

    // Gallery Section
    gallerySub: 'የፎቶዎች ማህደር',
    galleryTitle: 'የሰላማዊነት እይታ',
    galleryDesc: 'ቆንጆ የምግብ አቀራረቦችን፣ መኝታ ክፍሎችን እና የተራራ ላይ ውብ እይታዎችን የሚያሳዩ ፎቶዎቻችንን ይመልከቱ።',
    visualLobby: 'ዋና መግቢያዎች',
    visualDining: 'የምግብ አዳራሾች',
    visualWellness: 'የጤና መጠበቂያዎች',
    visualRoom: 'የእንግዳ ክፍሎች',
    artGallery: 'የፎቶዎች ማዕከል',
    categoryLabel: 'ዘርፍ',

    // Testimonial Section
    reviewSub: 'የእንግዶች ምስክርነት',

    // Contact Section
    contactSub: 'ያግኙን',
    contactTitleLine1: 'ከአስተናጋጆቻችን ደስክ',
    contactTitleLine2: 'ጋር ይገናኙ',
    contactDesc: 'ስለ ክፍሎች ልዩ ፍላጎቶች፣ የአመጋገብ ሁኔታዎች ወይም የስብሰባ አዳራሽ ዝግጅቶች ጥያቄ አለዎት? መልእክት ይላኩልን፤ አስተናጋጆቻችን በ2 የስራ ሰዓታት ውስጥ ይመልሳሉ።',
    locationLabel: 'የሪዞርቱ አድራሻ',
    locationValue: 'ማታያ ስቶን ሂልስ መንገድ፣ ኮንሶ ዞን፣ ደቡብ ኢትዮጵያ',
    telephonyLabel: 'ስልክ ቁጥሮች',
    phoneValue: '+251 46 555-5000 (የኮንሲዬርጅ አገልግሎት)',
    phoneToll: 'ከክፍያ ነፃ ስልክ፡ +251 (800) MATAYA',
    emailLabel: 'ኢሜይል አድራሻዎች',
    emailValue: 'concierge@matayaresort.com',
    emailToll: 'ለቦታ ማስያዝ፡ booking@matayaresort.com',
    contactHours: 'ሁልጊዜ 24/7 ክፍት ነው • ኮንሶ፣ ኢትዮጵያ',
    inquireTitle: 'ጥያቄዎን ይላኩ',
    fullNameLabel: 'ሙሉ ስም',
    emailAddressLabel: 'ኢሜይል አድራሻ',
    phoneLabel: 'ስልክ ቁጥር',
    subjectLabel: 'ርዕስ',
    messageLabel: 'የመልእክቱ ዝርዝር',
    messagePlaceholder: 'ስለ ቆይታዎ ምን ለማወቅ ይፈልጋሉ?',
    transmitting: 'መልእክቱ እየተላከ ነው...',
    sendInquiry: 'መልእክት ላክ',
    successTitle: 'መልእክቱ በተሳካ ሁኔታ ተልኳል!',
    successDesc: 'ጥያቄዎ ለአስተናጋጆቻችን ደርሷል። የማረጋገጫ ዝርዝሮችን በኢሜይልዎ እንልካለን።',
    inquireAgain: 'በድጋሚ ጠይቅ',
    nameValidation: 'ስም ቢያንስ 3 ፊደላት መሆን አለበት።',
    emailValidation: 'ትክክለኛ የኢሜይል አድራሻ ያስገቡ።',
    phoneValidation: 'ስልክ ቁጥር ማስገባት ግዴታ ነው።',
    subjectValidation: 'ርዕስ ማስገባት ግዴታ ነው።',
    messageValidation: 'መልእክት ቢያንስ 10 ፊደላት መሆን አለበት።',

    // Booking Modal
    reservationWizard: 'የቦታ ማስያዣ ቅጽ',
    bookingConfirmed: 'ቦታው ተይዟል',
    stepDates: 'ቀናትን ይምረጡ',
    stepGuest: 'የእንግዳ መረጃ',
    stepReview: 'ቅድመ እይታ',
    preferredSanctuary: 'የሚመርጡት ክፍል',
    capacityGuests: 'መያዝ የሚችለው እንግዳ',
    checkinDate: 'የመግቢያ ቀን',
    checkoutDate: 'የመውጫ ቀን',
    totalGuests: 'የእንግዶች ብዛት',
    durationSummary: 'የቆይታ ዋጋ ማጠቃለያ',
    totalEstimated: 'ጠቅላላ የሚገመት ዋጋ',
    registerName: 'ሙሉ ስም (ፓስፖርት/መታወቂያ)',
    specialRequests: 'ልዩ ፍላጎቶች (ካሉ)',
    specialRequestsHelper: 'ስትደርሱ እነዚህን ፍላጎቶች ለማሟላት ከፍተኛ ጥረት እናደርጋለን።',
    previewTitle: 'የመጨረሻ ደረጃ • ማጠቃለያ ቅድመ እይታ',
    assignedQuarters: 'የተመረጠው ክፍል',
    totalNights: 'ጠቅላላ ሌሊቶች',
    checkedInAt: 'መግቢያ ከቀኑ 8:00 ሰዓት ጀምሮ',
    checkedOutAt: 'መውጫ ረፋድ 5:00 ሰዓት ድረስ',
    leadTraveler: 'የእንግዳው ዝርዝር መረጃ',
    taxesIncluded: 'ታክስ እና ጥቅማጥቅሞችን ያካትታል',
    standardBilling: 'መደበኛ ክፍያ',
    finalCost: 'ጠቅላላ የመጨረሻ ዋጋ',
    successWizardTitle: 'ቦታው በተሳካ ሁኔታ ተይዟል!',
    successWizardSub: 'የመግቢያ ዝርዝሮች የያዘ ማረጋገጫ ተዘጋጅቶልዎታል።',
    ticketPass: 'የሪዞርቱ መግቢያ መታወቂያ',
    invoiceLabel: 'የክፍያ መጠየቂያ ቁጥር',
    back: 'ተመለስ',
    continue: 'ቀጥል',
    guarantee: 'ቦታ ማስያዙን አረጋግጥ',
    dashboardBtn: 'የእኔ ቦታዎች መቆጣጠሪያ',

    // Bookings Drawer
    reservationsHub: 'የቦታ ማስያዣዎች መቆጣጠሪያ',
    checkoutTitle: 'አያያዝ እና ዲጂታል መግቢያ',
    totalBilling: 'ጠቅላላ ክፍያ',
    timelineSchedules: 'የቆይታ የጊዜ ሰሌዳዎች',
    activeBookingsCount: 'ንቁ ቦታዎች',
    noRegisteredReserves: 'ምንም የተያዘ ቦታ አልተገኘም',
    noReservesHelper: 'ቦታ ለመያዝ እባክዎን በክፍሎች ማውጫ ውስጥ ይምረጡ።',
    checkedInBadge: 'ገብተዋል',
    confirmedBadge: 'የተረጋገጠ',
    expressCheckin: 'ፈጣን መግቢያ (Check-In)',
    cardCleared: 'ካርዱ ጸድቋል',
    drawerHelper: 'ዲጂታል መግቢያ (Check-in) መግባት የሚችሉት ከቀጠሮዎ 24 ሰዓት በፊት ነው። የመስመር ላይ መግቢያ ቁልፍን በበለጠ ፍጥነት ለመውሰድ ይረዳል።',
    cancelConfirm: 'እርግጠኛ ነዎት ይህንን ቦታ ማስያዝ መሰረዝ ይፈልጋሉ? ይህ ድርጊት ወደኋላ ሊመለስ አይችልም።'
  }
};

export const LOCALIZED_ROOMS_DATA = {
  en: [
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
      name: 'Deluxe Heritage Room 204',
      price: 299,
      description: 'An elegant sanctuary featuring sky-blue walls with vertical wood slat accents, a luxury gold-tufted headboard, and our signature handwoven Ethiopian tri-color bed runner. Complete with royal blue velvet pillows.',
      image: room204Img,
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
  ],
  am: [
    {
      id: 'room-std',
      name: 'ባህላዊ መደበኛ ክፍል (Standard Heritage)',
      price: 199,
      description: 'ታሪካዊ የስነ-ህንፃ እሴቶችን ከዘመናዊ ምቾቶች ጋር ያዋሐደ ውብ ክፍል፤ ለብቻ ወይም ለጥንዶች እጅግ ምቹ ነው።',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      amenities: ['ትልቅ አልጋ (King Bed)', 'ነጻ የዋይፋይ ግንኙነት', 'ዘመናዊ ስማርት ቲቪ', 'ሚኒ ባር', 'ኤስፕሬሶ ማሽን'],
      size: '35 ካሬ ሜትር',
      maxOccupancy: 2,
      rating: 4.8,
      category: 'Standard'
    },
    {
      id: 'room-dlx',
      name: 'ደሉክስ ክፍል ቁጥር 204 (Deluxe Heritage 204)',
      price: 299,
      description: 'ማራኪ የወርቅ ባለጥልፍ አልጋ፣ ደማቅ ሰማያዊ ትራስ፣ በተፈጥሮ እንጨት የተዋቡ የግድግዳ ሰሌዳዎች እና ልዩ የኢትዮጵያ ባህላዊ ባለ ቀለም አልጋ መሸፈኛን ያካተተ ዝነኛ የቅንጦት መኝታ ቤት።',
      image: room204Img,
      amenities: ['ደማቅ ትልቅ አልጋ', 'የግል በረንዳ (Balcony)', 'የእርከኖች እይታ', 'ጃኩዚ መታጠቢያ', 'የ24 ሰዓት ክፍል አገልግሎት'],
      size: '50 ካሬ ሜትር',
      maxOccupancy: 2,
      rating: 4.9,
      category: 'Deluxe'
    },
    {
      id: 'room-exe',
      name: 'ልዩ የማታያ ኤግዚኪውቲቭ ስዊት (Executive Mataya Suite)',
      price: 499,
      description: 'ከፍተኛው የቅንጦት ደረጃ፣ የተለየ የስራ ክፍል፣ ትልቅ ሳሎን፣ የምስራቅ ሸለቆዎችን የሚያይ በረንዳ እና የግል ረዳትን ያካትታል።',
      image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
      amenities: ['ፔንትሃውስ ትልቅ አልጋ', 'ሰፊ ሳሎን', 'ቪአይፒ ላውንጅ መግቢያ', 'የግል ረዳት (Butler)', 'ከፍተኛ የቅንጦት መታጠቢያ ምርቶች'],
      size: '85 ካሬ ሜትር',
      maxOccupancy: 3,
      rating: 5.0,
      category: 'Suite'
    },
    {
      id: 'room-fam',
      name: 'ፕሬዝዳንታዊ ቤተሰብ መኖሪያ (Presidential Family Haven)',
      price: 399,
      description: 'ሁለት ሰፋፊ መኝታ ቤቶች በአንድ ትልቅ የጋራ ሳሎን የተገናኙበት፣ ለቤተሰብ እጅግ በምቾት እንዲያርፉ ተደርጎ የተዘጋጀ።',
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
      amenities: ['1 ትልቅ እና 2 መካከለኛ አልጋዎች', 'የኩሽና መገልገያዎች', 'ከግል የአትክልት ስፍራ ጋር የተገናኘ', 'የልጆች መጫወቻ ስፍራ', 'የሞግዚት አገልግሎት አማራጭ'],
      size: '75 ካሬ ሜትር',
      maxOccupancy: 5,
      rating: 4.7,
      category: 'Family'
    }
  ]
};

export const LOCALIZED_SERVICES_DATA = {
  en: [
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
  ],
  am: [
    {
      id: 'srv-1',
      name: 'አውሬሊያ የምግብ አዳራሽ',
      description: 'በከፍተኛ ደረጃ በሰለጠኑ ባለሙያዎች የሚዘጋጁ ግሩም የአገር ውስጥና የአለም አቀፍ ምግቦች እና መጠጦች።',
      iconName: 'Utensils'
    },
    {
      id: 'srv-2',
      name: 'አዙር የተራራ መዋኛ ገንዳ',
      description: 'ከኮንሶ ሸለቆ ውብ እይታዎች ጋር የሚዋሃድ አስደናቂ ሞቅ ያለ መዋኛ እና የግል ማረፊያ ካባናዎች።',
      iconName: 'Waves'
    },
    {
      id: 'srv-3',
      name: 'ሶማ ስፓ እና ጤና መጠበቂያ',
      description: 'የሰውነት መታሸት፣ የሙቅ ድንጋይ ህክምናዎች እና የእንፋሎት መታጠቢያዎች ለአእምሮ እና አካል መነቃቃት።',
      iconName: 'Sparkles'
    },
    {
      id: 'srv-4',
      name: 'አፔክስ የስብሰባ አዳራሽ',
      description: 'ከፍተኛ የድምፅ ጥራትና ዘመናዊ ቴክኖሎጂዎች የታጠቁ፣ ለከፍተኛ መሪዎች ስብሰባዎች የተዘጋጀ አዳራሽ።',
      iconName: 'Briefcase'
    },
    {
      id: 'srv-5',
      name: 'ፈጣን የዋይፋይ ግንኙነት',
      description: 'በሁሉም ክፍሎችና በሪዞርቱ ቅጥር ግቢ ውስጥ ያለምንም መቆራረጥ የሚሰራ እጅግ ፈጣን የዋይፋይ ግንኙነት።',
      iconName: 'Wifi'
    },
    {
      id: 'srv-6',
      name: 'ቪአይፒ የጉዞ መኪናዎች',
      description: 'ከአየር ማረፊያ በቅንጡ መኪናዎች ማመላለስ እንዲሁም በኢትዮጵያ ታሪካዊ ቦታዎች ላይ አስደሳች ጉብኝት።',
      iconName: 'Car'
    }
  ]
};

export const LOCALIZED_GALLERY_DATA = {
  en: [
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
  ],
  am: [
    {
      id: 'gal-1',
      title: 'የማታያ ተራራ ቪላ',
      image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
      category: 'room'
    },
    {
      id: 'gal-2',
      title: 'አውሬሊያ ዋና የምግብ አዳራሽ',
      image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
      category: 'dining'
    },
    {
      id: 'gal-3',
      title: 'የሶማ ጤና እና ማሳጅ ክፍል',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      category: 'wellness'
    },
    {
      id: 'gal-4',
      title: 'የማርብል ዋና መቀበያ አዳራሽ',
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
      category: 'lobby'
    },
    {
      id: 'gal-5',
      title: 'በፀሐይ መግቢያ ስር የመዋኛ ገንዳ',
      image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80',
      category: 'wellness'
    },
    {
      id: 'gal-6',
      title: 'ልዩ የግል መኝታ ቤት ስዊት',
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
      category: 'room'
    },
    {
      id: 'gal-7',
      title: 'የባህላዊ መጠጦች መቅመሻ ስፍራ',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
      category: 'dining'
    },
    {
      id: 'gal-8',
      title: 'የቅንጣጣው ላውንጅ የእሳት ማገዶ',
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
      category: 'lobby'
    }
  ]
};

export const LOCALIZED_REVIEWS_DATA = {
  en: [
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
  ],
  am: [
    {
      id: 'rev-1',
      name: 'ሄለና ሮስቶቫ',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'ማታያ ሪዞርት ውስጥ የነበረን ቆይታ ፈጽሞ የማይረሳ ትዝታ ነው። የሚገርመው ከተራራው ጫፍ የሚታየው የኮንሶ የድንጋይ እርከን ውበት አቻ የለውም። እውነተኛ የአለም ደረጃ መስተንግዶ!',
      stayDate: 'በሰኔ 2026 ያረፉ'
    },
    {
      id: 'rev-2',
      name: 'ማርከስ ስተርሊንግ',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'የስፓ አገልግሎቱ እጅግ አዝናንቶኛል። የአውሬሊያ የምግብ አቅርቦቶችም ፍጹም ምርጥ ነበሩ፤ የአገልግሎት ጥራታቸው ምርጥ የሚባል ነው።',
      stayDate: 'በግንቦት 2026 ያረፉ'
    },
    {
      id: 'rev-3',
      name: 'ዶ/ር ኤቭሊን ሊን',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'እጅግ ውብ የሆነና ጸጥታ የሰፈነበት አካባቢ። በፕሬዝዳንታዊ ቤተሰብ ስዊት ውስጥ ነው ያረፍነው፤ ለልጆቻችን የሚያስደስት መጫወቻ ስፍራ ነበረው። በጣም ድንቅ ስራ ነው!',
      stayDate: 'በሚያዝያ 2026 ያረፉ'
    }
  ]
};
