// Site-wide configuration
// Centralized configuration for easy management

export const siteConfig = {
  // Brand Information
  brand: {
    name: 'Mercedes-Benz',
    tagline: 'The Best or Nothing',
    dealerName: 'PT Citrakarya Pranata',
    description: 'Authorized Mercedes-Benz Commercial Vehicle dealer for truck and bus sales, after sales, and training in Bandung.',
  },

  // SEO Configuration
  seo: {
    title: 'PT Citrakarya Pranata | Mercedes-Benz Commercial Vehicle',
    description: 'Dealer resmi Mercedes-Benz Truck & Bus untuk penjualan, purna jual, dan pelatihan kendaraan niaga di Bandung.',
    keywords: 'Mercedes-Benz Commercial Vehicle, Mercedes-Benz Truck, Mercedes-Benz Bus, dealer resmi Mercedes-Benz Bandung, PT Citrakarya Pranata',
  },

  // Theme Colors (matching Tailwind config)
  colors: {
    primary: '#000000',
    secondary: '#C0C0C0',
    accent: '#212121',
    background: '#FFFFFF',
  },

  // Animation defaults
  animations: {
    duration: {
      fast: 0.2,
      normal: 0.3,
      slow: 0.5,
    },
    easing: {
      smooth: [0.4, 0, 0.2, 1],
      bounce: [0.68, -0.55, 0.265, 1.55],
    },
  },

  // Breakpoints (matching Tailwind)
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
  },

  // API endpoints (for future use)
  api: {
    baseUrl: '/api',
    vehicles: '/api/vehicles',
    contact: '/api/contact',
  },
};

export default siteConfig;
