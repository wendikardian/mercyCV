import React, { useState, useEffect, useCallback } from 'react';

// Import slider images
import slider1 from '../../assets/slider/axor.jpg';
import slider2 from '../../assets/slider/office_ckp.jpg';
import slider3 from '../../assets/slider/office_ckp_2.jpg';
import slider4 from '../../assets/slider/part.jpg';

/**
 * Elegant Promo Slider Component
 * Mercedes-Benz style carousel with smooth transitions
 */
const PromoSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Slide data with elegant copy
  const slides = [
    {
      image: slider1,
      label: 'Commercial Vehicle',
      title: 'Mercedes-Benz Truck & Bus',
      description: 'Solusi kendaraan niaga premium untuk operasional bisnis yang menuntut durabilitas, efisiensi, dan layanan resmi.',
      cta: 'Lihat Penjualan',
      ctaLink: '#offers',
    },
    {
      image: slider2,
      label: 'Fleet Support',
      title: 'Siap Untuk Kebutuhan Armada',
      description: 'Dari truk distribusi hingga bus, tim kami membantu memilih konfigurasi kendaraan yang tepat untuk rute dan beban kerja Anda.',
      cta: 'Konsultasi',
      ctaLink: '#location',
    },
    {
      image: slider3,
      label: 'After Sales',
      title: 'Perawatan Resmi Commercial Vehicle',
      description: 'Dukungan servis, suku cadang, dan teknisi terlatih untuk menjaga uptime kendaraan niaga Mercedes-Benz Anda.',
      cta: 'Purna Jual',
      ctaLink: '#after-sales',
    },
    {
      image: slider4,
      label: 'Authorized Dealer',
      title: 'PT Citrakarya Pranata',
      description: 'Dealer resmi Mercedes-Benz Commercial Vehicle di Bandung untuk penjualan, purna jual, dan pelatihan.',
      cta: 'Tentang Kami',
      ctaLink: '#about',
    },
  ];

  // Auto-advance slides
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      handleNext();
    }, 6000); // 6 seconds per slide

    return () => clearInterval(interval);
  }, [currentSlide, isPaused]);

  const handleNext = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsTransitioning(false), 800);
  }, [isTransitioning, slides.length]);

  const handlePrev = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsTransitioning(false), 800);
  }, [isTransitioning, slides.length]);

  const handleDotClick = (index) => {
    if (isTransitioning || index === currentSlide) return;
    setIsTransitioning(true);
    setCurrentSlide(index);
    setTimeout(() => setIsTransitioning(false), 800);
  };

  return (
    <section
      id="offers"
      className="relative h-[70vh] md:h-[80vh] overflow-hidden bg-mercedes-black"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides Container */}
      <div className="relative h-full w-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`
              absolute inset-0 transition-all duration-1000 ease-out
              ${index === currentSlide
                ? 'opacity-100 scale-100 z-10'
                : 'opacity-0 scale-105 z-0'
              }
            `}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[8000ms] ease-out"
              style={{
                backgroundImage: `url(${slide.image})`,
                transform: index === currentSlide ? 'scale(1.05)' : 'scale(1)',
              }}
            />

            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

            {/* Vignette */}
            <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.5)]" />
          </div>
        ))}
      </div>

      {/* Content Container */}
      <div className="absolute inset-0 z-20 flex items-center">
        <div className="container-mercedes">
          <div className="max-w-2xl">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`
                  transition-all duration-700 ease-out
                  ${index === currentSlide
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8 absolute pointer-events-none'
                  }
                `}
              >
                {/* Label */}
                <span
                  className={`
                    inline-block px-4 py-2 bg-white/10 backdrop-blur-sm text-white
                    text-xs font-corp font-semibold tracking-[0.3em] uppercase mb-6
                    border-l-2 border-mercedes-silver
                    transition-all duration-700 delay-100
                    ${index === currentSlide ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}
                  `}
                >
                  {slide.label}
                </span>

                {/* Title */}
                <h2
                  className={`
                    text-4xl md:text-5xl lg:text-6xl font-corp font-semibold text-white
                    tracking-wide leading-tight mb-6
                    drop-shadow-[0_4px_30px_rgba(0,0,0,0.5)]
                    transition-all duration-700 delay-200
                    ${index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
                  `}
                >
                  {slide.title}
                </h2>

                {/* Description */}
                <p
                  className={`
                    text-lg md:text-xl text-white/80 font-corp font-light
                    leading-relaxed mb-10 max-w-lg
                    transition-all duration-700 delay-300
                    ${index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
                  `}
                >
                  {slide.description}
                </p>

                {/* CTA Button */}
                <a
                  href={slide.ctaLink}
                  className={`
                    group inline-flex items-center gap-3 px-8 py-4
                    bg-white text-mercedes-black font-corp font-semibold
                    text-sm tracking-[0.15em] uppercase
                    transition-all duration-500 delay-400
                    hover:bg-mercedes-silver hover:shadow-[0_20px_50px_rgba(255,255,255,0.2)]
                    ${index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
                  `}
                >
                  <span>{slide.cta}</span>
                  <svg
                    className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute inset-y-0 left-0 right-0 z-30 flex items-center justify-between px-4 md:px-8 pointer-events-none">
        {/* Previous Button */}
        <button
          onClick={handlePrev}
          disabled={isTransitioning}
          className="
            pointer-events-auto w-12 h-12 md:w-14 md:h-14
            flex items-center justify-center
            bg-black/30 backdrop-blur-sm border border-white/20
            text-white/70 hover:text-white hover:bg-black/50 hover:border-white/40
            transition-all duration-300
            disabled:opacity-50 disabled:cursor-not-allowed
            group
          "
          aria-label="Previous slide"
        >
          <svg
            className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={isTransitioning}
          className="
            pointer-events-auto w-12 h-12 md:w-14 md:h-14
            flex items-center justify-center
            bg-black/30 backdrop-blur-sm border border-white/20
            text-white/70 hover:text-white hover:bg-black/50 hover:border-white/40
            transition-all duration-300
            disabled:opacity-50 disabled:cursor-not-allowed
            group
          "
          aria-label="Next slide"
        >
          <svg
            className="w-6 h-6 transform group-hover:translate-x-1 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Slide Indicators / Progress */}
      <div className="absolute bottom-8 left-0 right-0 z-30">
        <div className="container-mercedes">
          <div className="flex items-center gap-6">
            {/* Dots Navigation */}
            <div className="flex items-center gap-3">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`
                    relative h-1 transition-all duration-500 overflow-hidden
                    ${index === currentSlide ? 'w-12 bg-white' : 'w-6 bg-white/30 hover:bg-white/50'}
                  `}
                  aria-label={`Go to slide ${index + 1}`}
                >
                  {/* Progress bar for active slide */}
                  {index === currentSlide && !isPaused && (
                    <div
                      className="absolute inset-y-0 left-0 bg-mercedes-silver animate-progress"
                      style={{ animationDuration: '6s' }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Slide Counter */}
            <div className="hidden md:flex items-center gap-2 text-white/60 font-corp text-sm">
              <span className="text-white font-semibold">{String(currentSlide + 1).padStart(2, '0')}</span>
              <span>/</span>
              <span>{String(slides.length).padStart(2, '0')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Corner Elements */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-white/20 z-20" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-white/20 z-20" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-white/20 z-20 hidden md:block" />
    </section>
  );
};

export default PromoSlider;
