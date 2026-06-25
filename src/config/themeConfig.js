// Central source of truth for every business niche the template can become.
// Add a new key here (with the same shape) and the entire site — colors,
// fonts, copy, and showcase — repaints itself for that niche. Nothing else
// in the codebase should hardcode "sports" or any other vertical.

// Hero photos are bundled local assets (not hotlinked) so they render
// reliably regardless of a visitor's network/ad-blocker — Vite serves them
// from the same origin as the app instead of an external CDN.
import heroSports from '../assets/hero-sports.jpg'
import heroTech from '../assets/hero-tech.jpg'

export const themeConfig = {
  sports: {
    slug: 'sports',
    businessName: 'Milano Sports',
    logoMark: 'MS',

    colors: {
      primary: '#16a34a',
      primaryLight: '#4ade80',
      primaryDark: '#14532d',
      accent: '#facc15',
      accentLight: '#fde047',
      surface: '#0a0a0a',
      surfaceRaised: '#171717',
      ink: '#fafafa',
      inkMuted: '#a3a3a3',
    },

    fonts: {
      heading: "'Space Grotesk', sans-serif",
      body: "'Inter', sans-serif",
    },

    navLinks: ['Work', 'About', 'Process', 'Contact'],
    contactCta: 'View Offers',
    whatsappNumber: '15551234567',
    whatsappMessage: "Hi! I'd like to know more about Milano Sports gear.",

    hero: {
      eyebrow: 'New Season Drop',
      titleLines: ['Train Like', 'A Champion'],
      subtitle:
        'Performance gear engineered for the field, the court, and everywhere in between. Built for the relentless.',
      ctaPrimary: 'View the Showcase',
      ctaSecondary: 'Watch the Reel',
      backgroundImage: heroSports,
    },

    marquee: [
      'TRUSTED BY PRO ATHLETES',
      '50+ GEAR DROPS SHIPPED',
      'FEATURED IN SPORTSTECH WEEKLY',
      'CUSTOM BUILDS AVAILABLE',
    ],

    offers: [
      '🔥 FLAT 30% OFF ON ALL FOOTWEAR — THIS WEEK ONLY',
      '🚚 FREE SHIPPING ON ORDERS OVER $75',
      '⚡ BUY 1 GET 1 FREE ON TRAINING ACCESSORIES',
      '🏆 EXTRA 10% OFF FOR FIRST-TIME CUSTOMERS',
    ],

    showcase: {
      heading: 'Selected Work',
      subtitle: 'A showcase of recent gear drops and collaborations.',
    },

    categories: ['All', 'Footwear', 'Apparel', 'Training', 'Accessories'],

    products: [
      {
        id: 'sp-1',
        name: 'Velocity Pro Runners',
        category: 'Footwear',
        tagline: 'Engineered for trail dominance and all-day comfort.',
        badge: 'Featured',
        image:
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
      },
      {
        id: 'sp-2',
        name: 'Apex Compression Tee',
        category: 'Apparel',
        tagline: 'Moisture-wicking fabric built for peak performance.',
        badge: 'New',
        image:
          'https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=1200&auto=format&fit=crop',
      },
      {
        id: 'sp-3',
        name: 'Core Resistance Bands',
        category: 'Training',
        tagline: 'A full-body system designed with pro trainers.',
        badge: null,
        image:
          'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop',
      },
      {
        id: 'sp-4',
        name: 'Summit Trail Jacket',
        category: 'Apparel',
        tagline: 'Weatherproof shell crafted for alpine conditions.',
        badge: 'New',
        image:
          'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200&auto=format&fit=crop',
      },
      {
        id: 'sp-5',
        name: 'Pro Grip Duffel Bag',
        category: 'Accessories',
        tagline: 'Modular storage designed alongside touring athletes.',
        badge: null,
        image:
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop',
      },
      {
        id: 'sp-6',
        name: 'Strike Force Cleats',
        category: 'Footwear',
        tagline: 'Precision traction built for explosive cuts.',
        badge: 'Featured',
        image:
          'https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },

  tech: {
    slug: 'tech',
    businessName: 'Nova Gadgets',
    logoMark: 'NG',

    colors: {
      primary: '#6366f1',
      primaryLight: '#a5b4fc',
      primaryDark: '#312e81',
      accent: '#22d3ee',
      accentLight: '#67e8f9',
      surface: '#09090f',
      surfaceRaised: '#15151f',
      ink: '#f5f5fa',
      inkMuted: '#94949f',
    },

    fonts: {
      heading: "'Space Grotesk', sans-serif",
      body: "'Inter', sans-serif",
    },

    navLinks: ['Work', 'About', 'Process', 'Contact'],
    contactCta: 'View Offers',
    whatsappNumber: '15557654321',
    whatsappMessage: "Hi! I'd like to know more about Nova Gadgets.",

    hero: {
      eyebrow: 'Next-Gen Tech',
      titleLines: ['Future Tech.', 'Today.'],
      subtitle:
        'Cutting-edge gadgets engineered for speed, precision, and seamless everyday carry. Upgrade your setup.',
      ctaPrimary: 'Explore the Work',
      ctaSecondary: 'Read the Story',
      backgroundImage: heroTech,
    },

    marquee: [
      'FEATURED IN TECHCRUNCH',
      '50+ PRODUCTS LAUNCHED',
      'TRUSTED BY 10K+ MAKERS',
      'CUSTOM BUILDS AVAILABLE',
    ],

    offers: [
      '🔥 20% OFF ON ALL AUDIO GEAR — THIS WEEK ONLY',
      '🚚 FREE 2-DAY SHIPPING ON ORDERS OVER $100',
      '⚡ TRADE-IN YOUR OLD DEVICE FOR INSTANT CREDIT',
      '🎁 FREE CHARGING DOCK WITH ANY SMARTWATCH',
    ],

    showcase: {
      heading: 'Selected Work',
      subtitle: 'A showcase of recent product launches and collaborations.',
    },

    categories: ['All', 'Audio', 'Wearables', 'Computing', 'Smart Home'],

    products: [
      {
        id: 'tc-1',
        name: 'Pulse ANC Earbuds',
        category: 'Audio',
        tagline: 'Adaptive noise cancellation tuned with audio engineers.',
        badge: 'Featured',
        image:
          'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1200&auto=format&fit=crop',
      },
      {
        id: 'tc-2',
        name: 'Orbit Smartwatch',
        category: 'Wearables',
        tagline: 'A wearable platform built around all-day biometrics.',
        badge: 'New',
        image:
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop',
      },
      {
        id: 'tc-3',
        name: 'Vector Mechanical Keyboard',
        category: 'Computing',
        tagline: 'Hot-swappable switches designed for power users.',
        badge: null,
        image:
          'https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=1200&auto=format&fit=crop',
      },
      {
        id: 'tc-4',
        name: 'Halo Smart Speaker',
        category: 'Smart Home',
        tagline: 'Spatial audio in a footprint that disappears.',
        badge: 'New',
        image:
          'https://images.unsplash.com/photo-1543512214-318c7553f230?q=80&w=1200&auto=format&fit=crop',
      },
      {
        id: 'tc-5',
        name: 'DriftCam Action Lens',
        category: 'Computing',
        tagline: 'Modular optics built for creators on the move.',
        badge: null,
        image:
          'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1200&auto=format&fit=crop',
      },
      {
        id: 'tc-6',
        name: 'Aero Charging Dock',
        category: 'Smart Home',
        tagline: 'Multi-device charging designed around minimal desks.',
        badge: 'Featured',
        image:
          'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
}

export const defaultBusinessType = 'sports'

export const isValidBusinessType = (type) =>
  Object.prototype.hasOwnProperty.call(themeConfig, type)
