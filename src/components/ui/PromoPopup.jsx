import React, { useState, useEffect } from 'react';

// Import promo image (you can change this to your actual promo image)
import promoImage from '../../assets/banners/commercial-vehicle-hero.jpg';

/**
 * Elegant Promo Popup Component
 * Mercedes-Benz style promotional popup with dark theme
 */
const PromoPopup = ({ delay = 3000 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    // Check if popup was already shown in this session
    const hasSeenPopup = sessionStorage.getItem('promoPopupSeen');

    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsVisible(true);
        document.body.style.overflow = 'hidden'; // Prevent scrolling
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [delay]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsVisible(false);
      setIsClosing(false);
      document.body.style.overflow = ''; // Restore scrolling
      sessionStorage.setItem('promoPopupSeen', 'true');
    }, 500);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isVisible) return null;

  return (
    <div
      className={`
        fixed inset-0 z-[100] flex items-center justify-center p-4
        transition-all duration-500
        ${isClosing ? 'opacity-0' : 'opacity-100'}
      `}
      onClick={handleBackdropClick}
    >
      {/* Backdrop */}
      <div
        className={`
          absolute inset-0 bg-black/80 backdrop-blur-sm
          transition-opacity duration-500
          ${isClosing ? 'opacity-0' : 'opacity-100'}
        `}
      />

      {/* Popup Container */}
      <div
        className={`
          relative w-full max-w-lg bg-mercedes-gray-900
          shadow-[0_25px_80px_rgba(0,0,0,0.8)]
          transform transition-all duration-500 ease-out
          ${isClosing ? 'scale-95 opacity-0 translate-y-4' : 'scale-100 opacity-100 translate-y-0'}
        `}
      >
        {/* Decorative Border */}
        <div className="absolute inset-0 border border-mercedes-gray-700 pointer-events-none" />
        <div className="absolute -inset-[1px] border border-mercedes-gray-800 pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="
            absolute -top-4 -right-4 z-10
            w-10 h-10 bg-mercedes-black border border-mercedes-gray-600
            flex items-center justify-center
            text-mercedes-gray-400 hover:text-white hover:border-white
            transition-all duration-300
            group
          "
          aria-label="Close popup"
        >
          <svg
            className="w-5 h-5 transform group-hover:rotate-90 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={promoImage}
            alt="Special Promotion"
            className="w-full h-full object-cover"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-mercedes-gray-900 via-transparent to-transparent" />

          {/* Promo Badge */}
          <div className="absolute top-4 left-4">
            <span className="
              inline-block px-4 py-2
              bg-mercedes-black/80 backdrop-blur-sm
              text-xs font-corp font-semibold tracking-[0.3em] uppercase text-mercedes-silver
              border-l-2 border-mercedes-silver
            ">
              Commercial Vehicle
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 text-center">
          {/* Title */}
          <h3 className="text-2xl md:text-3xl font-corp font-semibold text-white tracking-wide mb-4">
            Mercedes-Benz Commercial Vehicle
          </h3>

          {/* Elegant Divider */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-mercedes-gray-600" />
            <div className="w-2 h-2 rotate-45 border border-mercedes-gray-600" />
            <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-mercedes-gray-600" />
          </div>

          {/* Description */}
          <p className="text-mercedes-gray-400 font-corp font-light leading-relaxed mb-8">
            Temukan solusi penjualan, purna jual, dan pelatihan resmi untuk kendaraan niaga Mercedes-Benz.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#offers"
              onClick={handleClose}
              className="
                group relative w-full sm:w-auto px-8 py-4
                bg-white text-mercedes-black font-corp font-semibold
                text-sm tracking-[0.15em] uppercase
                overflow-hidden transition-all duration-500
                hover:shadow-[0_10px_40px_rgba(255,255,255,0.2)]
              "
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Lihat Detail
                <svg
                  className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-mercedes-silver transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            </a>

            <button
              onClick={handleClose}
              className="
                w-full sm:w-auto px-8 py-4
                bg-transparent text-mercedes-gray-400 font-corp font-light
                text-sm tracking-wider
                hover:text-white transition-colors duration-300
              "
            >
              Nanti Saja
            </button>
          </div>
        </div>

        {/* Bottom Decorative Line */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-mercedes-silver to-transparent" />
        </div>

        {/* Corner Decorations */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-mercedes-gray-600" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-mercedes-gray-600" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-mercedes-gray-600" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-mercedes-gray-600" />
      </div>
    </div>
  );
};

export default PromoPopup;
