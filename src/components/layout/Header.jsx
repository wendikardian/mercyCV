import React, { useState } from 'react';
import { MapPin, Menu, Phone, X, ChevronDown } from 'lucide-react';
import { navigationConfig } from '../../config/navigation.config';
import { useScroll, useMediaQuery, useToggle } from '../../hooks';

// Import logo images
import mbLogoWhite from '../../assets/logos/mb-white.png';
import mbLogoBlack from '../../assets/logos/mb-black.png';

/**
 * Desktop Navigation Menu Item with Dropdown
 */
const NavItem = ({ item, isActive, onHover, onLeave }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        setIsOpen(true);
        onHover?.(item.id);
      }}
      onMouseLeave={() => {
        setIsOpen(false);
        onLeave?.();
      }}
    >
      <a
        href={item.href}
        className={`
          flex items-center gap-1 px-3 py-2 text-[13px] font-medium tracking-wide
          transition-colors duration-300
          ${isActive
            ? 'text-white'
            : 'text-mercedes-gray-300 hover:text-white'
          }
        `}
      >
        {item.label}
        {item.hasSubmenu && (
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          />
        )}
      </a>

      {/* Dropdown Menu */}
      {item.hasSubmenu && isOpen && (
        <div className="absolute top-full left-0 pt-2 z-50">
          <div className="bg-mercedes-gray-900/95 backdrop-blur-md shadow-2xl border border-white/10 min-w-[240px] py-2 animate-fade-in">
            {item.submenu.map((subItem) => (
              <a
                key={subItem.id}
                href={subItem.href}
                className="
                  block px-5 py-3 text-sm text-mercedes-gray-300
                  hover:bg-white/10 hover:text-white
                  transition-colors duration-200
                "
              >
                {subItem.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Mobile Navigation Menu
 */
const MobileMenu = ({ isOpen, onClose, logo }) => {
  const [expandedItem, setExpandedItem] = useState(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Menu Panel */}
      <div className="absolute top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl overflow-y-auto">
        {/* Close Button */}
        <div className="flex items-center justify-between p-6 border-b border-mercedes-gray-100">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Mercedes-Benz Logo"
              className="h-9 w-auto"
            />
            <div className="border-l border-mercedes-gray-300 pl-2">
              <span className="block text-xs font-semibold text-mercedes-gray-900 font-corp">PT Citrakarya Pranata</span>
              <span className="block text-[10px] font-light text-mercedes-gray-600 uppercase tracking-[0.12em]">Commercial Vehicle</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-mercedes-gray-100 rounded-full transition-colors"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="py-4">
          {navigationConfig.mainNav.map((item) => (
            <div key={item.id} className="border-b border-mercedes-gray-100">
              {item.hasSubmenu ? (
                <button
                  onClick={() => setExpandedItem(expandedItem === item.id ? null : item.id)}
                  className="
                    flex items-center justify-between w-full px-6 py-4
                    text-left text-base font-medium text-mercedes-gray-900
                    hover:bg-mercedes-gray-50 transition-colors
                  "
                >
                  {item.label}
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${
                      expandedItem === item.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              ) : (
                <a
                  href={item.href}
                  onClick={onClose}
                  className="
                    block w-full px-6 py-4 text-base font-medium text-mercedes-gray-900
                    hover:bg-mercedes-gray-50 transition-colors
                  "
                >
                  {item.label}
                </a>
              )}

              {/* Submenu */}
              {item.hasSubmenu && expandedItem === item.id && (
                <div className="bg-mercedes-gray-50 py-2">
                  {item.submenu.map((subItem) => (
                    <a
                      key={subItem.id}
                      href={subItem.href}
                      className="
                        block px-10 py-3 text-sm text-mercedes-gray-600
                        hover:text-mercedes-black hover:bg-mercedes-gray-100
                        transition-colors
                      "
                      onClick={onClose}
                    >
                      {subItem.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Contact Info */}
        <div className="p-6 bg-mercedes-gray-50 mt-auto">
          <p className="text-sm text-mercedes-gray-600 mb-2">PT Citrakarya Pranata</p>
          <p className="text-base font-medium text-mercedes-black">
            {navigationConfig.contact.phone}
          </p>
          <p className="text-sm text-mercedes-gray-600 mt-1">
            24H {navigationConfig.contact.emergencyPhone}
          </p>
          <p className="text-sm text-mercedes-gray-500 mt-1">
            {navigationConfig.contact.hours}
          </p>
        </div>
      </div>
    </div>
  );
};

/**
 * Main Header Component
 * Elegant, responsive header with Mercedes-Benz styling
 */
export const Header = ({ variant = 'default' }) => {
  const { isScrolled, scrollDirection, isAtTop } = useScroll(50);
  const { isMobile, isDesktop } = useMediaQuery();
  const { isOpen: isMobileMenuOpen, toggle: toggleMobileMenu, close: closeMobileMenu } = useToggle(false);
  const [activeNavItem, setActiveNavItem] = useState(null);

  // Determine header style based on scroll and variant
  const isTransparent = variant === 'transparent' && isAtTop;
  const isHidden = scrollDirection === 'down' && isScrolled && !isMobileMenuOpen;

  const headerClasses = `
    fixed top-0 left-0 right-0 z-40
    transition-all duration-500 ease-out
    ${isHidden ? '-translate-y-full' : 'translate-y-0'}
    bg-mercedes-black/95 backdrop-blur-md shadow-[0_10px_35px_rgba(0,0,0,0.35)]
  `;

  const textColor = 'text-white';
  const iconColor = 'text-mercedes-gray-300 hover:text-white';

  return (
    <>
      <header className={headerClasses}>
        {/* Top Bar - Contact Info (Desktop only) */}
        {isDesktop && (
          <div className={`
            border-b transition-colors duration-300
            ${isTransparent
              ? 'border-white/20 bg-black/20'
              : 'border-mercedes-gray-800 bg-mercedes-gray-900'
            }
          `}>
            <div className="container-mercedes">
              <div className="flex items-center justify-between py-2 text-xs">
                <div className="flex items-center gap-6 text-mercedes-gray-400">
                  <a href={`tel:${navigationConfig.contact.phoneHref}`} className="hover:text-white transition-colors flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5" />
                    {navigationConfig.contact.phone}
                  </a>
                  <span className="hidden xl:inline">{navigationConfig.contact.hours}</span>
                </div>
                <div className="flex items-center gap-4 text-mercedes-gray-400">
                  <a href="/#location" className="hover:text-white transition-colors flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    Bandung, Jawa Barat
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Navigation */}
        <div className="container-mercedes">
          <div className="flex items-center justify-between h-18 lg:h-20 gap-4">
            {/* Logo */}
            <a
              href="/"
              className="flex items-center gap-3 group shrink-0"
              aria-label="Mercedes-Benz Home"
            >
              <img
                src={mbLogoWhite}
                alt="Mercedes-Benz Logo"
                className={`${isMobile ? 'h-8' : 'h-10'} w-auto group-hover:scale-105 transition-transform duration-300`}
              />
              <div className={`hidden md:block ${textColor} border-l border-white/30 pl-3`}>
                <span className="block text-sm font-semibold tracking-wide font-corp">PT Citrakarya Pranata</span>
                <span className="hidden xl:block text-[11px] font-light tracking-[0.16em] uppercase opacity-80">{navigationConfig.contact.dealerLabel}</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            {isDesktop && (
              <nav className="flex items-center justify-end">
                {navigationConfig.mainNav.map((item) => (
                  <NavItem
                    key={item.id}
                    item={item}
                    isActive={activeNavItem === item.id}
                    onHover={setActiveNavItem}
                    onLeave={() => setActiveNavItem(null)}
                  />
                ))}
              </nav>
            )}

            {/* Utility Icons */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              {isDesktop && (
                <a
                  href="/#location"
                  className="hidden xl:inline-flex items-center gap-2 border border-white/25 px-4 py-2 text-xs font-corp font-semibold uppercase tracking-[0.14em] text-white hover:bg-white hover:text-mercedes-black transition-colors"
                >
                  Hubungi
                </a>
              )}

              {/* Mobile Menu Toggle */}
              {!isDesktop && (
                <button
                  onClick={toggleMobileMenu}
                  className={`p-2 rounded-full hover:bg-white/10 transition-colors ${iconColor}`}
                  aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                >
                  {isMobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={closeMobileMenu} logo={mbLogoBlack} />

      {/* Spacer for fixed header */}
      <div className={`${isDesktop ? 'h-[104px]' : 'h-[72px]'}`} />
    </>
  );
};

export default Header;
