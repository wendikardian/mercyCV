import React from 'react';
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, Music2 } from 'lucide-react';
import { navigationConfig } from '../../config/navigation.config';

// Import logo images
import mbLogoWhite from '../../assets/logos/mb-white.png';
import ckpLogoWhite from '../../assets/logos/ckp-white.png';

/**
 * Footer Component
 * Elegant footer matching Mercedes-Benz design language
 */
export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const companyLinks = navigationConfig.mainNav.filter((item) =>
    ['home', 'profile', 'contact', 'news-promo'].includes(item.id),
  );
  const serviceLinks = navigationConfig.mainNav.filter((item) =>
    ['sales', 'after-sales', 'training'].includes(item.id),
  );

  const iconMap = {
    Facebook: Facebook,
    Instagram: Instagram,
    Youtube: Youtube,
    Music2: Music2,
  };

  return (
    <footer className="bg-mercedes-black text-white">
      {/* Main Footer Content */}
      <div className="container-mercedes py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-4 mb-6">
              <img
                src={mbLogoWhite}
                alt="Mercedes-Benz Logo"
                className="h-12 w-auto"
              />
              <div className="h-10 w-px bg-mercedes-gray-700"></div>
              <img
                src={ckpLogoWhite}
                alt="CKP Logo"
                className="h-10 w-auto"
              />
            </div>
            <div className="mb-4">
              <span className="block text-base font-semibold tracking-wide font-corp">PT Citrakarya Pranata</span>
              <span className="block text-sm text-mercedes-gray-400">{navigationConfig.contact.dealerLabel}</span>
            </div>
            <p className="text-mercedes-gray-400 text-sm leading-relaxed mb-6">
              Solusi resmi Mercedes-Benz Truck & Bus untuk penjualan, purna jual,
              dan pelatihan kendaraan niaga di Bandung.
            </p>
            {/* Social Links */}
            <div className="grid gap-3">
              {navigationConfig.social.map((social) => {
                const Icon = iconMap[social.icon];
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 text-mercedes-gray-400 hover:text-white transition-colors duration-300"
                    aria-label={social.label}
                  >
                    {Icon && <Icon className="w-4 h-4 flex-shrink-0" />}
                    <span className="text-sm">
                      <span className="text-mercedes-gray-500 group-hover:text-mercedes-gray-300">
                        {social.label}
                      </span>
                      <span className="mx-2 text-mercedes-gray-700">/</span>
                      <span>{social.handle}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-6">
              Perusahaan
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-mercedes-gray-400 hover:text-white text-sm transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-6">
              Layanan
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-mercedes-gray-400 hover:text-white text-sm transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-6">
              Kontak
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-mercedes-gray-400 flex-shrink-0 mt-0.5" />
                <span className="text-mercedes-gray-400 text-sm">
                  {navigationConfig.contact.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-mercedes-gray-400 flex-shrink-0" />
                <a
                  href={`tel:${navigationConfig.contact.phoneHref}`}
                  className="text-mercedes-gray-400 hover:text-white text-sm transition-colors duration-300"
                >
                  T {navigationConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-mercedes-gray-400 flex-shrink-0" />
                <a
                  href={`tel:${navigationConfig.contact.emergencyPhoneHref}`}
                  className="text-mercedes-gray-400 hover:text-white text-sm transition-colors duration-300"
                >
                  24H {navigationConfig.contact.emergencyPhone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-mercedes-gray-400 flex-shrink-0" />
                <a
                  href={`mailto:${navigationConfig.contact.email}`}
                  className="text-mercedes-gray-400 hover:text-white text-sm transition-colors duration-300"
                >
                  {navigationConfig.contact.email}
                </a>
              </li>
            </ul>
            <p className="text-mercedes-gray-500 text-xs mt-4">
              {navigationConfig.contact.hours}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-mercedes-gray-800">
        <div className="container-mercedes py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-mercedes-gray-500">
            <p>© {currentYear} PT Citrakarya Pranata. All rights reserved.</p>
            <p>Authorized Mercedes-Benz Commercial Vehicle Dealer</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
