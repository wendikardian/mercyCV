// Navigation configuration for the PT Citrakarya Pranata Commercial Vehicle site.
// The main menu mirrors the legacy WordPress header content from context/header.txt.

export const navigationConfig = {
  // Main navigation items
  mainNav: [
    {
      id: 'home',
      label: 'Beranda',
      href: '/',
      hasSubmenu: false,
    },
    {
      id: 'profile',
      label: 'Profil',
      href: '/#about',
      hasSubmenu: true,
      submenu: [
        {
          id: 'about',
          label: 'Tentang Kami',
          href: '/#about',
        },
        {
          id: 'facilities',
          label: 'Fasilitas',
          href: '/#facilities',
        },
        {
          id: 'customers',
          label: 'Customer',
          href: '/#customers',
        },
      ],
    },
    {
      id: 'sales',
      label: 'Penjualan',
      href: '/#vehicles',
      hasSubmenu: true,
      submenu: [
        {
          id: 'vehicles',
          label: 'Kendaraan',
          href: '/#vehicles',
        },
        {
          id: 'sales-program',
          label: 'Sales Program',
          href: '/#sales-program',
        },
      ],
    },
    {
      id: 'after-sales',
      label: 'Purna Jual',
      href: '/purna-jual',
      hasSubmenu: true,
      submenu: [
        {
          id: 'after-sales-overview',
          label: 'Overview Purna Jual',
          href: '/#after-sales',
        },
        {
          id: 'aftersales-program',
          label: 'Aftersales Program',
          href: '/#aftersales-program',
        },
        {
          id: 'spare-parts',
          label: 'Spare Part',
          href: '/#spare-parts',
        },
        {
          id: 'purna-jual-page',
          label: 'Halaman Purna Jual',
          href: '/purna-jual',
        },
      ],
    },
    {
      id: 'training',
      label: 'Pelatihan',
      href: '/#training',
      hasSubmenu: false,
    },
    {
      id: 'contact',
      label: 'Kontak',
      href: '/#location',
      hasSubmenu: false,
    },
    {
      id: 'news-promo',
      label: 'Berita & Promo',
      href: '/berita-promo',
      hasSubmenu: false,
    },
  ],

  // Utility navigation (top right icons/links)
  utilityNav: [
    { id: 'search', label: 'Search', icon: 'Search' },
    { id: 'location', label: 'Find Dealer', icon: 'MapPin' },
    { id: 'saved', label: 'Saved Vehicles', icon: 'Heart' },
    { id: 'account', label: 'Account', icon: 'User' },
  ],

  // Contact information
  contact: {
    dealerLabel: 'Authorized Mercedes-Benz CV Dealer',
    phone: '022.8602.8602',
    phoneHref: '+622286028602',
    emergencyPhone: '0811.2333.898',
    emergencyPhoneHref: '+628112333898',
    email: 'mercedesckpcv@gmail.com',
    address: 'Jl. Soekarno Hatta 727 Bandung',
    hours: 'Monday - Friday: 08:00-17:00 | Saturday: 08:00-13:00',
  },

  // Social media links
  social: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: 'mercedesbenzckp_cv',
      href: 'https://www.instagram.com/mercedesbenzckp_cv/',
      icon: 'Instagram',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'MercedesBenzCV.CKP',
      href: 'https://www.facebook.com/MercedesBenzCV.CKP',
      icon: 'Facebook',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: 'Mercedes-Benz CKP CV',
      href: 'https://www.tiktok.com/search?q=Mercedes-Benz%20CKP%20CV',
      icon: 'Music2',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: 'mercedes ckpcv',
      href: 'https://www.youtube.com/results?search_query=mercedes+ckpcv',
      icon: 'Youtube',
    },
  ],
};

export default navigationConfig;
