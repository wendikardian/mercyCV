import { useState } from "react";
import { Header, Footer } from "./components";
import { PromoSlider, PromoPopup } from "./components/ui";
import { BeritaPromo } from "./pages/BeritaPromo";
import PurnaJual from "./pages/PurnaJual";
import { navigationConfig } from "./config/navigation.config";
import {
  CalendarCheck,
  Car,
  ClipboardCheck,
  Gauge,
  GraduationCap,
  MapPinned,
  ShieldCheck,
  UserCheck,
  Wrench,
} from "lucide-react";

// Import hero background image
import heroBg from "./assets/banners/commercial-vehicle-hero.jpg";
import showroomAbout from "./assets/images/home/img2.jpg";
import aftersalesService from "./assets/images/home/img1.jpg";
import trainingImage from "./assets/gallery/training-truck-driver.jpg";
import productOh from "./assets/products/oh-1626-modeloverview.jpg";
import productO500 from "./assets/products/o-500.jpg";
import productOf from "./assets/products/of-chassis.jpg";
import productAxor from "./assets/products/axor-mining.png";
import spareGauge from "./assets/spare-parts/dual-pressure-gauge.jpg";
import sparePulley from "./assets/spare-parts/pulley.jpg";

const customerLogoModules = import.meta.glob(
  "./assets/images/customer/*.{png,jpg,jpeg,webp,svg}",
  {
    eager: true,
    import: "default",
    query: "?url",
  }
);

const customerLogos = Object.entries(customerLogoModules)
  .map(([path, src]) => {
    const fileName = path.split("/").pop() || "Customer";
    const name = fileName
      .replace(/\.[^/.]+$/, "")
      .replace(/[_-]+/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());

    return {
      name,
      src: String(src),
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

const CUSTOMER_LOGO_ROW_COUNT = 5;
const customerLogoRows = Array.from(
  { length: CUSTOMER_LOGO_ROW_COUNT },
  (_, rowIndex) =>
    customerLogos.filter((_, logoIndex) => logoIndex % CUSTOMER_LOGO_ROW_COUNT === rowIndex)
);

const whatsappSparePartsUrl =
  "https://api.whatsapp.com/send?phone=6281120211274&text=Hai%2C%20saya%20mengetahui%20nomer%20ini%20dari%20Website%20CV%20PT%20Citrakarya%20Pranata%20dan%20ingin%20menanyakan%20tentang%20sparepart%20CV.%20Terima%20kasih";
const whatsappBookingServiceUrl =
  "https://api.whatsapp.com/send?phone=628112333898&text=Hai%2C%20Saya%20mengetahui%20nomer%20ini%20dari%20Website%20CV%20CKP%20dan%20ingin%20melakukan%20booking%20service%20secara%20online.";
const whatsappContactUrl =
  "https://api.whatsapp.com/send?phone=6281120211274&text=Hai%2C%20saya%20mengetahui%20Whatsapp%20ini%20melalui%20website%20CV%20Citrakarya%20Pranata%2C%20dan%20saya%20ingin%20bertanya%20tentang%20produk%20dan%20layanan.";
const linktreeUrl =
  "https://linktr.ee/mercedesckpcv?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQPOTM2NjE5NzQzMzkyNDU5AAGnN_EByieSmiylMhyowV6OcgtwWGNo41B-64kjrM-qOHBhvfDgDMxyBoHNtkQ_aem__dQB658fOI3v8maqvL8Rqg";

const productHighlights = [
  {
    name: "OH",
    category: "Chassis Bus",
    image: productOh,
    href: "#vehicles",
  },
  {
    name: "O 500",
    category: "Chassis Bus",
    image: productO500,
    href: "#vehicles",
  },
  {
    name: "OF",
    category: "Chassis Bus",
    image: productOf,
    href: "#vehicles",
  },
  {
    name: "Axor Series",
    category: "Truck Kami",
    image: productAxor,
    href: "#vehicles",
  },
];

const spareParts = [
  {
    name: "Dual Pressure Gauge",
    code: "A0015427008",
    image: spareGauge,
  },
  {
    name: "Pulley",
    code: "A3762057210",
    image: sparePulley,
  },
];

const salesPrograms = [
  {
    title: "Free Driver Training",
    description:
      "Training driver on-site before unit in operation. Periodical training, max. 3 times.",
    icon: Car,
  },
  {
    title: "Free Periodical Service",
    description:
      "3 times free periodical service and additional 5 times or by customer request.",
    icon: CalendarCheck,
  },
  {
    title: "Free Consultation",
    description:
      "Increase productivity and effectiveness, including fuel consumption and driver behavior review.",
    icon: ClipboardCheck,
  },
  {
    title: "Free Technician Training",
    description:
      "Training for customer technician before or after unit in operation.",
    icon: GraduationCap,
  },
  {
    title: "Technician On Site",
    description:
      "Support to keep units operating at maximum uptime, run daily inspections, transfer skill and knowledge, and supervise troubleshooting.",
    icon: UserCheck,
  },
];

const facilities = [
  {
    title: "Site Location",
    description:
      "Head Office in Bandung, 3 CV Bus sites in Jakarta, 2 CV Truck sites in Central Java and Riau.",
    icon: MapPinned,
  },
  {
    title: "Certified Trainer",
    description:
      "1 certified trainer for technician and driver periodical improvement.",
    icon: ClipboardCheck,
  },
  {
    title: "Certified Man Power",
    description:
      "More than 200 certified manpower supporting operations across 6 locations.",
    icon: ShieldCheck,
  },
  {
    title: "24H Service",
    description:
      "Service support for unit breakdown and troubleshooting needs.",
    icon: Gauge,
  },
  {
    title: "Field Service",
    description:
      "Regular visit and technical consultation for commercial vehicle customers.",
    icon: Wrench,
  },
];

const experiences = [
  {
    title: "On Site Parts Stock (OSPS)",
    groups: [
      {
        label: "CV Truck",
        items: [
          "Malindo Mandiri Makmur",
          "Putra Perkasa Abadi",
          "Jaga Usaha Sandai",
        ],
      },
      {
        label: "CV Bus",
        items: [
          "Transportasi Jakarta",
          "Mayasari Bakti",
          "Pahala Kencana",
          "San Putra Sejahtera",
          "Kerub Pariwisata",
        ],
      },
    ],
  },
  {
    title: "Shorten Breakdown Time",
    description:
      "Available technician and parts for fast response to unit breakdown, problem identification, and repair.",
  },
  {
    title: "Retrofit Retarder",
    description:
      "Retarder improvement to extend brake lining lifetime from replacement twice a month to once a year.",
  },
  {
    title: "Service Contract Calculation",
    description: "Calculate rates, scheduled, and unscheduled maintenance.",
    items: [
      "Trans Jakarta",
      "Mayasari Bakti",
      "Pahala Kencana",
      "Putra Perkasa Abadi",
      "Malindo Mandiri Makmur",
      "Jaga Usaha Sandai",
    ],
  },
];

const aftersalesPrograms = [
  {
    code: "OSPS",
    title: "On Site Parts Stock",
    subtitle: "Parts Availability",
    description:
      "Optimalisasi ketersediaan parts di area customer untuk mempercepat pemenuhan kebutuhan operasional.",
    icon: Wrench,
    features: [
      {
        title: "Remote Area",
        description: "Optimization parts availability in customer warehouse.",
      },
      {
        title: "Discount Parts",
        description: "Special discount with minimum purchase.",
      },
      {
        title: "Term of Payment",
        description: "Periodical billing and payment.",
      },
      {
        title: "Integrated System",
        description: "Online system to control and calculate parts stock.",
      },
    ],
  },
  {
    code: "OTD",
    title: "One Time Deal",
    subtitle: "OTD",
    description:
      "Program pembelian parts dengan skema khusus untuk kebutuhan supply, harga, dan pengiriman yang lebih fleksibel.",
    icon: CalendarCheck,
    features: [
      {
        title: "List Parts Negotiable",
        description: "Daftar parts dapat disesuaikan dengan kebutuhan unit.",
      },
      {
        title: "Partial Delivery",
        description: "Partial delivery maximum 3 times in a year.",
      },
      {
        title: "Special Price",
        description: "Harga khusus untuk kebutuhan parts terencana.",
      },
      {
        title: "Partial Supply",
        description: "Partial supply when stock ready.",
      },
      {
        title: "Additional Discount",
        description: "Additional discount with minimum purchase.",
      },
    ],
  },
  {
    code: "CCP",
    title: "Customer Centric Program",
    subtitle: "CCP",
    description:
      "Program aftersales yang lebih fleksibel untuk kebutuhan overhaul, benefit, periode, dan diskon customer.",
    icon: UserCheck,
    features: [
      {
        title: "Special Package for Overhaul",
        description: "Paket khusus untuk kebutuhan overhaul kendaraan.",
      },
      {
        title: "Flexible Period Program",
        description: "Periode program dapat disesuaikan dengan kebutuhan.",
      },
      {
        title: "Additional Attractive Discount",
        description: "Diskon tambahan yang lebih atraktif.",
      },
      {
        title: "Flexible Benefit Request",
        description: "Benefit program dapat dikonsultasikan sesuai request.",
      },
    ],
  },
];

const achievements = [
  {
    year: "2011",
    items: ["Best Bus Dealer 2011"],
  },
  {
    year: "2013",
    items: [
      "The Best Performance After-Sales Bus Dealer 2013.",
      "The Most Innovative Dealer 2013.",
    ],
  },
  {
    year: "2014",
    items: [
      "The Best Bus Dealer 2014.",
      "The Best Performance Bus After Sales 2014.",
    ],
  },
  {
    year: "2015",
    items: [
      "Commercial Vehicle Dealer of The Year 2015",
      "Best in Sales Commercial Vehicle 2015",
      "Best in Aftersales Commercial Vehicle 2015",
    ],
  },
  {
    year: "2017",
    items: [
      "Dealer of The Year Commercial Vehicle 2017.",
      "The Best in Bus sales CV.",
      "The Best in Bus After-sales CV.",
      "The Best in Sprinter sales.",
    ],
  },
  {
    year: "2018",
    items: [
      "Bus Dealer of The Year 2019.",
      "Truck Asia Dealer of The Year 2019.",
      "The Best Sales Performance of Bus 2018.",
      "The Best After-Sales Performance of Bus 2018.",
      "The Best After-Sales Performance of Truck Asia 2018.",
    ],
  },
  {
    year: "2019",
    items: ["Best After-sales Bus 2019."],
  },
  {
    year: "2021",
    items: [
      "Dealer of The Year for Bus 2021.",
      "Best Sales Performances for Bus.",
      "Best After-Sales Performances for Bus.",
    ],
  },
  {
    year: "2022",
    items: [
      "Commercial Vehicles Dealer of The Year 2022.",
      "Dealer of The Year for Bus 2022.",
      "Best Sales Bus 2022.",
      "Best After-Sales Bus 2022.",
      "1st Runner up Best After-Sales Axor 2022.",
      "2nd Runner up Best Sales Actros & Arocs 2022.",
      "2nd Runner up Best After-Sales Actros & Arocs 2022.",
    ],
  },
  {
    year: "2023",
    items: [
      "Commercial Vehicles Dealer of The Year 2023.",
      "Best Sales Bus 2023",
      "Best After-Sales Bus 2023",
      "Best Customer Experience 2023",
    ],
  },
  {
    year: "2024",
    items: [
      "Overall Dealer of The Year 2024",
      "Dealer of The Year Bus 2024",
      "Best Finance Performance 2024",
      "Best Sales Bus 2024",
      "Best Aftersales Bus 2024",
      "2nd Runner up Best Aftersales Truck Arocs Actros 2024",
      "2nd Runner up Best Sales Truck Axor 2024",
    ],
  },
  {
    year: "2025",
    items: [
      "Dealer of The Year for Bus 2025",
      "Best Sales Bus 2025",
      "Best Aftersales Bus 2025",
      "Best Finance Performance 2025",
      "Best Customer Experience 2025",
      "2nd Runner up Best Aftersales Truck Arocs 2025",
      "2nd Runner up Best Sales Truck Axor 2025",
    ],
  },
];

function App() {
  const [activeSalesProgram, setActiveSalesProgram] = useState(salesPrograms[0]);
  const [activeAftersalesProgram, setActiveAftersalesProgram] = useState(
    aftersalesPrograms[0]
  );
  const ActiveSalesProgramIcon = activeSalesProgram.icon;
  const ActiveAftersalesProgramIcon = activeAftersalesProgram.icon;
  const { pathname } = window.location;
  const isBeritaPromoPage = pathname === "/berita-promo";
  const isPurnaJualPage = pathname === "/purna-jual";

  if (isBeritaPromoPage) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <BeritaPromo />
        <Footer />
      </div>
    );
  }

  if (isPurnaJualPage) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <PurnaJual />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Promo Popup - appears after 3 seconds */}
      <PromoPopup delay={3000} />

      {/* Header - use variant="transparent" for hero sections with background images */}
      <Header variant="transparent" />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section - Mercedes-Benz Official Style */}
        <section
          className="relative h-[70vh] min-h-[500px] max-h-[700px] flex items-center bg-cover bg-center bg-no-repeat overflow-hidden"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          {/* Bottom Gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-mercedes-black/20 to-transparent"></div>
        </section>

        {/* Elegant Section Transition */}
        <div className="relative bg-mercedes-black">
          {/* Decorative Top Line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
            <div className="flex items-center gap-4">
              <div className="w-16 md:w-24 h-[1px] bg-gradient-to-r from-transparent to-mercedes-silver"></div>
              <div className="w-3 h-3 rotate-45 border border-mercedes-silver"></div>
              <div className="w-16 md:w-24 h-[1px] bg-gradient-to-l from-transparent to-mercedes-silver"></div>
            </div>
          </div>

          {/* Section Label */}
          <div className="py-12 px-4 text-center">
            <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
            <a
              href={linktreeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-32 flex-col items-center justify-center gap-2 border border-mercedes-gray-800 px-6 py-4 text-mercedes-silver/80 transition-colors hover:border-mercedes-silver hover:text-white"
            >
              <span className="text-xs font-corp font-semibold uppercase tracking-[0.35em]">
                Link Penting Mercedes-Benz CV
              </span>
              <span className="text-sm font-corp font-light tracking-wide text-mercedes-gray-400">
                Akses cepat ke informasi resmi, kontak, promo, dan layanan CKP CV
              </span>
            </a>
            <a
              href="/berita-promo"
              className="flex min-h-32 flex-col items-center justify-center gap-2 border border-mercedes-gray-800 px-6 py-4 text-mercedes-silver/80 transition-colors hover:border-mercedes-silver hover:text-white"
            >
              <span className="text-xs font-corp font-semibold uppercase tracking-[0.35em]">
                Berita & Promo
              </span>
              <span className="text-sm font-corp font-light tracking-wide text-mercedes-gray-400">
                Lihat berita & promo dari PT Citrakarya Pranata
              </span>
            </a>
            </div>
          </div>
        </div>

        {/* Promo Slider Section */}
        <PromoSlider />

        {/* Transition from Slider to Collection */}
        <div className="relative bg-mercedes-black py-16">
          {/* Top gradient from slider */}
          <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-black/50 to-transparent"></div>

          {/* Decorative Element */}
          <div className="flex items-center justify-center gap-6">
            <div className="w-20 md:w-32 h-[1px] bg-gradient-to-r from-transparent via-mercedes-gray-700 to-mercedes-gray-600"></div>
            <div className="relative">
              <div className="w-4 h-4 rotate-45 bg-mercedes-gray-800 border border-mercedes-gray-600"></div>
              <div className="absolute inset-0 w-4 h-4 rotate-45 bg-mercedes-silver/20 animate-ping"></div>
            </div>
            <div className="w-20 md:w-32 h-[1px] bg-gradient-to-l from-transparent via-mercedes-gray-700 to-mercedes-gray-600"></div>
          </div>

          {/* Bottom gradient to white section */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
        </div>

        {/* Commercial Vehicle Models Section */}
        <section id="vehicles" className="py-16 bg-white">
          <div className="container-mercedes">
            {/* Section Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-corp font-semibold tracking-wide text-mercedes-gray-900 mb-2">
                COMMERCIAL VEHICLE
              </h2>
            </div>

            <div className="mb-14">
              <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="mb-3 block text-xs font-corp font-semibold uppercase tracking-[0.3em] text-mercedes-gray-500">
                    Product Kami
                  </span>
                  <h3 className="text-2xl md:text-4xl font-corp font-light text-mercedes-gray-900">
                    Bus, Truck, dan Special Truck
                  </h3>
                </div>
                <a
                  href="#location"
                  className="text-sm font-corp font-semibold uppercase tracking-[0.14em] text-mercedes-gray-900 link-underline"
                >
                  Konsultasi Produk
                </a>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {productHighlights.map((product) => (
                  <a
                    key={product.name}
                    href={product.href}
                    className="group border border-mercedes-gray-200 bg-mercedes-gray-50 transition-colors hover:bg-white"
                  >
                    <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-white p-5">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="border-t border-mercedes-gray-200 p-5">
                      <span className="mb-2 block text-xs font-corp uppercase tracking-[0.18em] text-mercedes-gray-500">
                        {product.category}
                      </span>
                      <h4 className="text-lg font-corp font-semibold text-mercedes-gray-900">
                        {product.name}
                      </h4>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Sales Program Section */}
            <section
              id="sales-program"
              className="mb-16 scroll-mt-32 overflow-hidden border border-mercedes-gray-200 bg-mercedes-gray-50"
            >
              <div className="border-b border-mercedes-gray-200 bg-white px-6 py-6 md:px-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div>
                    <span className="mb-3 block text-xs font-corp font-semibold uppercase tracking-[0.3em] text-mercedes-gray-500">
                      Penjualan
                    </span>
                    <h3 className="text-2xl md:text-4xl font-corp font-light text-mercedes-gray-900">
                      Sales Program
                    </h3>
                  </div>
                  <p className="max-w-xl font-corp font-light leading-relaxed text-mercedes-gray-600">
                    Program pendamping pembelian unit untuk membantu customer
                    menyiapkan operasional armada sejak hari pertama.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-0 lg:grid-cols-[1fr_360px_1fr]">
                <div className="grid border-b border-mercedes-gray-200 lg:border-b-0 lg:border-r">
                  {salesPrograms.slice(0, 2).map((program) => {
                    const ProgramIcon = program.icon;
                    const isActive = activeSalesProgram.title === program.title;

                    return (
                      <button
                        key={program.title}
                        type="button"
                        onClick={() => setActiveSalesProgram(program)}
                        className={`group flex min-h-48 items-start gap-5 border-b border-mercedes-gray-200 p-6 text-left transition-colors last:border-b-0 md:p-8 ${
                          isActive
                            ? "bg-mercedes-black text-white"
                            : "bg-white text-mercedes-gray-900 hover:bg-mercedes-gray-100"
                        }`}
                      >
                        <span
                          className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isActive
                              ? "border-white/40 bg-white text-mercedes-black"
                              : "border-mercedes-gray-300 bg-mercedes-gray-50 text-mercedes-gray-800 group-hover:border-mercedes-gray-900"
                          }`}
                        >
                          <ProgramIcon className="h-6 w-6" strokeWidth={1.8} />
                        </span>
                        <span>
                          <span className="mb-3 block text-xl font-corp font-semibold leading-snug">
                            {program.title}
                          </span>
                          <span
                            className={`block text-sm font-corp font-light leading-relaxed ${
                              isActive
                                ? "text-mercedes-gray-200"
                                : "text-mercedes-gray-600"
                            }`}
                          >
                            {program.description}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-white p-8">
                  <div className="absolute inset-8 rounded-full border border-dashed border-mercedes-gray-300"></div>
                  <div className="absolute h-72 w-72 rounded-full border-[22px] border-mercedes-gray-100"></div>
                  <div className="relative z-10 flex h-56 w-56 flex-col items-center justify-center rounded-full border border-mercedes-gray-200 bg-white text-center shadow-[0_28px_90px_rgba(0,0,0,0.12)]">
                    <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-mercedes-black text-white">
                      <ActiveSalesProgramIcon className="h-7 w-7" strokeWidth={1.8} />
                    </span>
                    <span className="px-8 text-2xl font-corp font-semibold leading-tight text-mercedes-gray-900">
                      {activeSalesProgram.title}
                    </span>
                  </div>
                  <div className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full border border-mercedes-gray-200"></div>
                  <div className="pointer-events-none absolute -left-12 top-12 h-24 w-24 rounded-full border border-mercedes-gray-200"></div>
                </div>

                <div className="grid border-t border-mercedes-gray-200 lg:border-l lg:border-t-0">
                  {salesPrograms.slice(2).map((program) => {
                    const ProgramIcon = program.icon;
                    const isActive = activeSalesProgram.title === program.title;

                    return (
                      <button
                        key={program.title}
                        type="button"
                        onClick={() => setActiveSalesProgram(program)}
                        className={`group flex min-h-40 items-start gap-5 border-b border-mercedes-gray-200 p-6 text-left transition-colors last:border-b-0 md:p-8 ${
                          isActive
                            ? "bg-mercedes-black text-white"
                            : "bg-white text-mercedes-gray-900 hover:bg-mercedes-gray-100"
                        }`}
                      >
                        <span
                          className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isActive
                              ? "border-white/40 bg-white text-mercedes-black"
                              : "border-mercedes-gray-300 bg-mercedes-gray-50 text-mercedes-gray-800 group-hover:border-mercedes-gray-900"
                          }`}
                        >
                          <ProgramIcon className="h-6 w-6" strokeWidth={1.8} />
                        </span>
                        <span>
                          <span className="mb-3 block text-xl font-corp font-semibold leading-snug">
                            {program.title}
                          </span>
                          <span
                            className={`block text-sm font-corp font-light leading-relaxed ${
                              isActive
                                ? "text-mercedes-gray-200"
                                : "text-mercedes-gray-600"
                            }`}
                          >
                            {program.description}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-4 border-t border-mercedes-gray-200 bg-white px-6 py-6 md:flex-row md:items-center md:justify-between md:px-8">
                <p className="font-corp text-sm font-light leading-relaxed text-mercedes-gray-600">
                  Pilih program untuk melihat fokus layanan yang mendukung
                  kebutuhan pembelian dan operasional unit Mercedes-Benz CV.
                </p>
                <a
                  href={whatsappContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-mercedes-black px-5 py-3 text-xs font-corp font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-mercedes-gray-800"
                >
                  Konsultasi Sales Program
                </a>
              </div>
            </section>

            {/* Daimler Truck Indonesia Product Widget */}
            <div className="overflow-hidden border border-mercedes-gray-200 bg-white shadow-[0_24px_80px_rgba(0,0,0,0.08)]">
              <iframe
                src="https://daimlertruckid.com/id/widget/product?dealer_id=11&utm_source=ckp&utm_medium=widget&utm_content=dealerid_11&utm_term=organic&utm_campaign=aon_ckp"
                width="100%"
                height="1000"
                title="Daimler Truck Indonesia Product Widget"
                className="block w-full border-0"
                loading="lazy"
              ></iframe>
            </div>

            <div id="spare-parts" className="mt-20 scroll-mt-28">
              <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="mb-3 block text-xs font-corp font-semibold uppercase tracking-[0.3em] text-mercedes-gray-500">
                    Spare Part Kami
                  </span>
                  <h3 className="text-2xl md:text-4xl font-corp font-light text-mercedes-gray-900">
                    Spare Parts Asli Mercedes-Benz
                  </h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="/purna-jual"
                    className="inline-flex items-center border border-mercedes-gray-900 px-5 py-3 text-xs font-corp font-semibold uppercase tracking-[0.14em] text-mercedes-gray-900 transition-colors hover:bg-mercedes-black hover:text-white"
                  >
                    Purna Jual
                  </a>
                  <a
                    href={whatsappSparePartsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-mercedes-black px-5 py-3 text-xs font-corp font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-mercedes-gray-800"
                  >
                    Tanya Sparepart
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {spareParts.map((part) => (
                  <a
                    key={part.name}
                    href={whatsappSparePartsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-1 overflow-hidden border border-mercedes-gray-200 bg-white transition-shadow hover:shadow-[0_24px_80px_rgba(0,0,0,0.08)] sm:grid-cols-[220px_1fr]"
                  >
                    <div className="aspect-square overflow-hidden bg-mercedes-gray-100">
                      <img
                        src={part.image}
                        alt={part.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-col justify-center p-6">
                      <span className="mb-3 text-xs font-corp uppercase tracking-[0.18em] text-mercedes-gray-500">
                        {part.code}
                      </span>
                      <h4 className="mb-4 text-2xl font-corp font-semibold text-mercedes-gray-900">
                        {part.name}
                      </h4>
                      <span className="text-sm font-corp font-semibold uppercase tracking-[0.14em] text-mercedes-gray-900">
                        Hubungi Kami
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Facilities Section */}
        <section id="facilities" className="bg-mercedes-gray-100 py-20 scroll-mt-32">
          <div className="container-mercedes">
            <div className="mb-12 flex flex-col gap-4 border-b border-mercedes-gray-300 pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="mb-3 block text-xs font-corp font-semibold uppercase tracking-[0.3em] text-mercedes-gray-500">
                  Company Profile
                </span>
                <h2 className="text-3xl md:text-4xl font-corp font-light text-mercedes-gray-900">
                  Our Facilities
                </h2>
              </div>
              <p className="max-w-xl font-corp font-light leading-relaxed text-mercedes-gray-600">
                Dukungan fasilitas dan tenaga tersertifikasi untuk layanan
                kendaraan niaga Mercedes-Benz di Indonesia.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {facilities.map((facility) => {
                const FacilityIcon = facility.icon;

                return (
                  <article
                    key={facility.title}
                    className="group flex h-full flex-col border border-mercedes-gray-200 bg-white p-6 text-center transition-shadow hover:shadow-[0_24px_70px_rgba(0,0,0,0.08)]"
                  >
                    <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-mercedes-gray-200 bg-mercedes-gray-100 transition-colors group-hover:bg-mercedes-black">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-mercedes-gray-900 text-white transition-colors group-hover:bg-mercedes-gray-800">
                        <FacilityIcon className="h-8 w-8" strokeWidth={1.7} />
                      </div>
                    </div>
                    <h3 className="mb-4 text-lg font-corp font-semibold text-mercedes-gray-900">
                      {facility.title}
                    </h3>
                    <p className="text-sm font-corp font-light leading-relaxed text-mercedes-gray-600">
                      {facility.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Experiences Section */}
        <section className="bg-white pb-20">
          <div className="container-mercedes">
            <div className="mb-12 flex flex-col gap-4 border-b border-mercedes-gray-300 pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="mb-3 block text-xs font-corp font-semibold uppercase tracking-[0.3em] text-mercedes-gray-500">
                  Company Profile
                </span>
                <h2 className="text-3xl md:text-4xl font-corp font-light text-mercedes-gray-900">
                  Our Experiences
                </h2>
              </div>
              <p className="max-w-xl font-corp font-light leading-relaxed text-mercedes-gray-600">
                Pengalaman layanan yang mendukung produktivitas armada dan
                kesiapan operasional kendaraan niaga Mercedes-Benz.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              {experiences.map((experience) => (
                <article
                  key={experience.title}
                  className="flex min-h-72 flex-col border border-mercedes-gray-200 bg-mercedes-gray-50 p-6 transition-shadow hover:bg-white hover:shadow-[0_24px_70px_rgba(0,0,0,0.08)]"
                >
                  <span className="mb-6 h-[1px] w-12 bg-mercedes-gray-900"></span>
                  <h3 className="mb-4 text-xl font-corp font-semibold leading-snug text-mercedes-gray-900">
                    {experience.title}
                  </h3>

                  {experience.description && (
                    <p className="text-sm font-corp font-light leading-relaxed text-mercedes-gray-600">
                      {experience.description}
                    </p>
                  )}

                  {experience.groups && (
                    <div className="space-y-5">
                      {experience.groups.map((group) => (
                        <div key={group.label}>
                          <h4 className="mb-2 text-sm font-corp font-semibold text-mercedes-gray-800">
                            {group.label}
                          </h4>
                          <ul className="space-y-1.5">
                            {group.items.map((item) => (
                              <li
                                key={item}
                                className="flex gap-2 text-sm font-corp font-light leading-relaxed text-mercedes-gray-600"
                              >
                                <span className="mt-2 h-1 w-1 flex-shrink-0 rotate-45 bg-mercedes-gray-700"></span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {experience.items && (
                    <ul className="mt-5 space-y-1.5">
                      {experience.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2 text-sm font-corp font-light leading-relaxed text-mercedes-gray-600"
                        >
                          <span className="mt-2 h-1 w-1 flex-shrink-0 rotate-45 bg-mercedes-gray-700"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="py-24 bg-mercedes-gray-900 text-white">
          <div className="container-mercedes">
            {/* Section Header */}
            <div className="text-center mb-16">
              <span className="inline-block text-xs font-corp font-semibold tracking-[0.3em] uppercase text-mercedes-gray-400 mb-4">
                Profil Dealer
              </span>
              <h2 className="text-3xl md:text-5xl font-corp font-light tracking-wide mb-6">
                Tentang Kami
              </h2>
              <div className="w-16 h-[2px] bg-white mx-auto mb-8"></div>
            </div>

            {/* About Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
              {/* Showroom Image */}
              <div className="relative">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={showroomAbout}
                    alt="Mercedes-Benz Showroom"
                    className="w-full h-full object-cover"
                  />
                  {/* Dark Shadow Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
                  {/* Vignette Effect */}
                  <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.6)]"></div>
                </div>
                {/* Decorative Element */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-mercedes-gray-700 -z-10"></div>
              </div>

              {/* Text Content */}
              <div>
                <h3 className="text-2xl md:text-3xl font-corp font-semibold mb-6 tracking-wide">
                  PT Citrakarya Pranata
                </h3>
                <p className="text-mercedes-gray-300 font-corp font-light leading-relaxed mb-6">
                  <span className="text-white font-semibold">
                    {navigationConfig.contact.dealerLabel}
                  </span>{" "}
                  — Didirikan dengan akte nomor 7 tanggal 11 April 1988 dari
                  Notaris Agus Madjid S.H., Notaris di Jakarta dengan kedudukan
                  di Bandung.
                </p>
                <p className="text-mercedes-gray-300 font-corp font-light leading-relaxed mb-6">
                  PT. Citrakarya Pranata merupakan perusahaan jasa dibidang
                  penjualan dan purna jual kendaraan Mercedes-Benz, mobil
                  Premium dan kendaraan komersial. Kami menitikberatkan kepada
                  kebutuhan terhadap alat transportasi premium yang berkualitas
                  tinggi.
                </p>
                <p className="text-mercedes-gray-300 font-corp font-light leading-relaxed mb-8">
                  Didasarkan sebagai suatu wadah yang menjembatani kepentingan
                  operasional baik secara perusahaan maupun personal, kami
                  berkomitmen memberikan layanan terbaik untuk Anda.
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-8 pt-8 border-t border-mercedes-gray-700">
                  <div>
                    <span className="block text-3xl md:text-4xl font-corp font-semibold text-white mb-2">
                      36+
                    </span>
                    <span className="text-mercedes-gray-400 font-corp text-sm uppercase tracking-wider">
                      Years Experience
                    </span>
                  </div>
                  <div>
                    <span className="block text-3xl md:text-4xl font-corp font-semibold text-white mb-2">
                      1988
                    </span>
                    <span className="text-mercedes-gray-400 font-corp text-sm uppercase tracking-wider">
                      Established
                    </span>
                  </div>
                  {/* <div>
                    <span className="block text-3xl md:text-4xl font-corp font-semibold text-white mb-2">#1</span>
                    <span className="text-mercedes-gray-400 font-corp text-sm uppercase tracking-wider">In Bandung</span>
                  </div> */}
                </div>

                <div className="mt-8 border-t border-mercedes-gray-700 pt-8">
                  <span className="mb-4 block text-xs font-corp font-semibold uppercase tracking-[0.24em] text-mercedes-gray-400">
                    MB CV Social Media
                  </span>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {navigationConfig.social.map((social) => (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group border border-mercedes-gray-700 px-4 py-3 transition-colors hover:border-mercedes-silver hover:bg-white hover:text-mercedes-black"
                      >
                        <span className="block text-[11px] font-corp font-semibold uppercase tracking-[0.18em] text-mercedes-gray-400 group-hover:text-mercedes-gray-600">
                          {social.label}
                        </span>
                        <span className="mt-1 block text-sm font-corp font-light text-mercedes-gray-200 group-hover:text-mercedes-black">
                          {social.handle}
                        </span>
                      </a>
                    ))}
                    <a
                      href={`mailto:${navigationConfig.contact.email}`}
                      className="group border border-mercedes-gray-700 px-4 py-3 transition-colors hover:border-mercedes-silver hover:bg-white hover:text-mercedes-black"
                    >
                      <span className="block text-[11px] font-corp font-semibold uppercase tracking-[0.18em] text-mercedes-gray-400 group-hover:text-mercedes-gray-600">
                        Email
                      </span>
                      <span className="mt-1 block text-sm font-corp font-light text-mercedes-gray-200 group-hover:text-mercedes-black">
                        {navigationConfig.contact.email}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievements Section */}
            <div className="border-t border-mercedes-gray-700 pt-20">
              <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="mb-3 block text-xs font-corp font-semibold uppercase tracking-[0.3em] text-mercedes-gray-400">
                    Prestasi Dealer
                  </span>
                  <h3 className="text-2xl md:text-4xl font-corp font-light tracking-wide text-white">
                    Prestasi Kami
                  </h3>
                </div>
                <p className="max-w-xl font-corp font-light leading-relaxed text-mercedes-gray-300">
                  Jejak penghargaan ini menegaskan konsistensi layanan penjualan dan purna jual untuk kendaraan niaga Mercedes-Benz.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {achievements.map((achievement) => (
                  <article
                    key={achievement.year}
                    className="border border-mercedes-gray-700 bg-mercedes-gray-800/40 p-6 transition-colors hover:bg-mercedes-gray-800"
                  >
                    <span className="mb-4 block text-sm font-corp font-semibold uppercase tracking-[0.3em] text-mercedes-silver">
                      {achievement.year}
                    </span>
                    <ul className="space-y-3">
                      {achievement.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm font-corp font-light leading-relaxed text-mercedes-gray-200"
                        >
                          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rotate-45 bg-mercedes-silver"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            {/* Commercial Vehicle Focus Section */}
            <div id="after-sales" className="bg-mercedes-gray-800/50 p-10 md:p-16 scroll-mt-28 mt-20">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <span className="inline-block text-xs font-corp font-semibold tracking-[0.3em] uppercase text-mercedes-silver mb-4">
                    Purna Jual Commercial Vehicle
                  </span>
                  <h3 className="text-2xl md:text-3xl font-corp font-light mb-6">
                    Menjaga Armada Tetap Produktif
                  </h3>
                  <p className="text-mercedes-gray-300 font-corp font-light leading-relaxed mb-6">
                    Kami mendukung operasional kendaraan niaga Mercedes-Benz
                    melalui layanan servis resmi, suku cadang, dan konsultasi
                    teknis untuk kebutuhan armada.
                  </p>
                  <ul className="space-y-3 mb-8">
                    {[
                      "Truck & bus service support",
                      "Genuine parts",
                      "Fleet maintenance consultation",
                      "Emergency service support",
                      "Driver and mechanic training",
                      "Commercial vehicle sales consultation",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-mercedes-gray-300 font-corp font-light"
                      >
                        <svg
                          className="w-5 h-5 text-mercedes-silver flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappContactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white font-corp font-semibold text-sm uppercase tracking-[0.1em] group"
                  >
                    <span className="link-underline">Hubungi Tim Kami</span>
                    <svg
                      className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </a>
                </div>

                {/* Second Image with Actual Image */}
                <div className="relative">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                    src={aftersalesService}
                      alt="Mercedes-Benz After Sales Service"
                      className="w-full h-full object-cover"
                    />
                    {/* Dark Shadow Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
                    {/* Vignette Effect */}
                    <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.6)]"></div>
                  </div>
                  {/* Decorative Element */}
                  <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-mercedes-gray-700 -z-10"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Aftersales Program Section */}
        <section id="aftersales-program" className="bg-white py-24 scroll-mt-32">
          <div className="container-mercedes">
            <div className="mb-10 flex flex-col gap-4 border-b border-mercedes-gray-300 pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="mb-3 block text-xs font-corp font-semibold uppercase tracking-[0.3em] text-mercedes-gray-500">
                  Purna Jual
                </span>
                <h2 className="text-3xl md:text-5xl font-corp font-light tracking-wide text-mercedes-gray-900">
                  Aftersales Program
                </h2>
              </div>
              <p className="max-w-xl font-corp font-light leading-relaxed text-mercedes-gray-600">
                Program purna jual untuk menjaga ketersediaan parts, efisiensi
                biaya, dan fleksibilitas perawatan armada.
              </p>
            </div>

            <div className="mb-10 grid grid-cols-1 gap-3 md:grid-cols-3">
              {aftersalesPrograms.map((program) => {
                const ProgramIcon = program.icon;
                const isActive =
                  activeAftersalesProgram.code === program.code;

                return (
                  <button
                    key={program.code}
                    type="button"
                    onClick={() => setActiveAftersalesProgram(program)}
                    className={`group flex items-center gap-4 border p-4 text-left transition-colors ${
                      isActive
                        ? "border-mercedes-black bg-mercedes-black text-white"
                        : "border-mercedes-gray-200 bg-mercedes-gray-50 text-mercedes-gray-900 hover:bg-white"
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isActive
                          ? "border-white/40 bg-white text-mercedes-black"
                          : "border-mercedes-gray-300 bg-white text-mercedes-gray-900 group-hover:border-mercedes-gray-900"
                      }`}
                    >
                      <ProgramIcon className="h-6 w-6" strokeWidth={1.8} />
                    </span>
                    <span>
                      <span className="block text-xs font-corp font-semibold uppercase tracking-[0.2em] opacity-70">
                        {program.code}
                      </span>
                      <span className="mt-1 block font-corp text-lg font-semibold leading-snug">
                        {program.title}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="overflow-hidden border border-mercedes-gray-200 bg-mercedes-gray-50">
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px_1fr]">
                <div className="grid gap-4 border-b border-mercedes-gray-200 p-6 md:grid-cols-2 lg:border-b-0 lg:border-r lg:p-8">
                  {activeAftersalesProgram.features
                    .slice(0, Math.ceil(activeAftersalesProgram.features.length / 2))
                    .map((feature) => (
                      <article
                        key={feature.title}
                        className="group border border-mercedes-gray-200 bg-white p-5 transition-shadow hover:shadow-[0_18px_50px_rgba(0,0,0,0.08)]"
                      >
                        <span className="mb-5 block h-[1px] w-10 bg-mercedes-gray-900"></span>
                        <h3 className="mb-3 text-xl font-corp font-semibold leading-snug text-mercedes-gray-900">
                          {feature.title}
                        </h3>
                        <p className="text-sm font-corp font-light leading-relaxed text-mercedes-gray-600">
                          {feature.description}
                        </p>
                      </article>
                    ))}
                </div>

                <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden bg-white p-8">
                  <div className="absolute h-80 w-80 rounded-full border border-dashed border-mercedes-gray-300"></div>
                  <div className="absolute h-64 w-64 rounded-full border-[18px] border-mercedes-gray-100"></div>
                  <div className="relative z-10 flex h-56 w-56 flex-col items-center justify-center rounded-full bg-mercedes-gray-900 p-8 text-center text-white shadow-[0_26px_80px_rgba(0,0,0,0.18)]">
                    <ActiveAftersalesProgramIcon
                      className="mb-4 h-9 w-9 text-mercedes-silver"
                      strokeWidth={1.7}
                    />
                    <span className="block text-4xl font-corp font-semibold leading-none">
                      {activeAftersalesProgram.code}
                    </span>
                    <span className="mt-4 block text-lg font-corp font-semibold leading-tight">
                      {activeAftersalesProgram.subtitle}
                    </span>
                  </div>
                  <div className="absolute bottom-6 left-6 text-xs font-corp font-semibold uppercase tracking-[0.25em] text-mercedes-gray-400">
                    PT Citrakarya Pranata
                  </div>
                </div>

                <div className="grid gap-4 border-t border-mercedes-gray-200 p-6 md:grid-cols-2 lg:border-l lg:border-t-0 lg:p-8">
                  {activeAftersalesProgram.features
                    .slice(Math.ceil(activeAftersalesProgram.features.length / 2))
                    .map((feature) => (
                      <article
                        key={feature.title}
                        className="group border border-mercedes-gray-200 bg-white p-5 transition-shadow hover:shadow-[0_18px_50px_rgba(0,0,0,0.08)]"
                      >
                        <span className="mb-5 block h-[1px] w-10 bg-mercedes-gray-900"></span>
                        <h3 className="mb-3 text-xl font-corp font-semibold leading-snug text-mercedes-gray-900">
                          {feature.title}
                        </h3>
                        <p className="text-sm font-corp font-light leading-relaxed text-mercedes-gray-600">
                          {feature.description}
                        </p>
                      </article>
                    ))}
                </div>
              </div>

              <div className="flex flex-col gap-4 border-t border-mercedes-gray-200 bg-white px-6 py-6 md:flex-row md:items-center md:justify-between md:px-8">
                <div>
                  <h3 className="text-xl font-corp font-semibold text-mercedes-gray-900">
                    {activeAftersalesProgram.title}
                  </h3>
                  <p className="mt-2 max-w-3xl font-corp text-sm font-light leading-relaxed text-mercedes-gray-600">
                    {activeAftersalesProgram.description}
                  </p>
                </div>
                <a
                  href={whatsappBookingServiceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-shrink-0 items-center justify-center bg-mercedes-black px-5 py-3 text-xs font-corp font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-mercedes-gray-800"
                >
                  Konsultasi Aftersales
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Training Section */}
        <section id="training" className="py-24 bg-mercedes-gray-100 scroll-mt-28">
          <div className="container-mercedes">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block text-xs font-corp font-semibold tracking-[0.3em] uppercase text-mercedes-gray-500 mb-4">
                  Pelatihan
                </span>
                <h2 className="text-3xl md:text-5xl font-corp font-light tracking-wide text-mercedes-gray-900 mb-6">
                  Driver & Mechanic Training
                </h2>
                <div className="w-16 h-[2px] bg-mercedes-black mb-8"></div>
                <p className="text-mercedes-gray-600 font-corp font-light text-lg leading-relaxed mb-8">
                  Program pelatihan membantu pengemudi dan mekanik memahami
                  operasional kendaraan niaga Mercedes-Benz secara lebih aman,
                  efisien, dan profesional.
                </p>
                <a
                  href="#location"
                  className="inline-flex items-center px-8 py-4 bg-mercedes-black text-white font-corp font-semibold text-sm tracking-[0.14em] uppercase hover:bg-mercedes-gray-800 transition-colors"
                >
                  Jadwalkan Pelatihan
                </a>
              </div>
              <div className="relative overflow-hidden bg-mercedes-gray-900">
                <img
                  src={trainingImage}
                  alt="Mercedes-Benz commercial vehicle training"
                  className="w-full aspect-[4/3] object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Product & Services Shortcuts */}
        <section className="bg-mercedes-black py-20 text-white">
          <div className="container-mercedes">
            <div className="mb-10 text-center">
              <span className="mb-4 block text-xs font-corp font-semibold uppercase tracking-[0.35em] text-mercedes-gray-400">
                Produk & Layanan
              </span>
              <h2 className="text-3xl md:text-5xl font-corp font-light tracking-wide">
                Akses Layanan Utama
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                {
                  title: "Lokasi Kami",
                  description: "Lokasi Dealer Bus & Truck Mercedes-Benz PT Citrakarya Pranata",
                  href: "#location",
                },
                {
                  title: "Booking Service",
                  description: "Online booking service, body and paint, serta dukungan purna jual.",
                  href: whatsappBookingServiceUrl,
                  external: true,
                },
                {
                  title: "Suku Cadang",
                  description: "Spare parts asli Mercedes-Benz untuk kebutuhan kendaraan niaga.",
                  href: whatsappSparePartsUrl,
                  external: true,
                },
              ].map((service) => (
                <a
                  key={service.title}
                  href={service.href}
                  target={service.external ? "_blank" : undefined}
                  rel={service.external ? "noopener noreferrer" : undefined}
                  className="group border border-white/15 bg-white/[0.03] p-7 transition-colors hover:bg-white hover:text-mercedes-black"
                >
                  <span className="mb-10 block h-[2px] w-12 bg-mercedes-silver transition-all duration-300 group-hover:w-20 group-hover:bg-mercedes-black"></span>
                  <h3 className="mb-4 text-2xl font-corp font-semibold">
                    {service.title}
                  </h3>
                  <p className="font-corp font-light leading-relaxed text-mercedes-gray-300 group-hover:text-mercedes-gray-700">
                    {service.description}
                  </p>
                </a>
              ))}
            </div>

            <div className="mt-10 text-center">
              <a
                href={whatsappContactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-white text-mercedes-black font-corp font-semibold text-sm uppercase tracking-[0.14em] transition-colors hover:bg-mercedes-silver"
              >
                Hubungi Kami
              </a>
            </div>
          </div>
        </section>

        {/* Trusted Customers Section */}
        <section id="customers" className="overflow-hidden bg-mercedes-gray-100 py-20 scroll-mt-32">
          <div className="container-mercedes">
            <div className="mb-10 flex flex-col gap-4 border-b border-mercedes-gray-300 pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="mb-3 block text-xs font-corp font-semibold uppercase tracking-[0.3em] text-mercedes-gray-500">
                  Customer Kami
                </span>
                <h2 className="text-3xl md:text-5xl font-corp font-light tracking-wide text-mercedes-gray-900">
                  Telah Dipercayai Oleh
                </h2>
              </div>
              <p className="max-w-xl font-corp font-light leading-relaxed text-mercedes-gray-600">
                Partner dan pelanggan armada yang mempercayakan kebutuhan
                kendaraan niaga Mercedes-Benz kepada PT Citrakarya Pranata.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-mercedes-gray-100 to-transparent md:w-40"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-mercedes-gray-100 to-transparent md:w-40"></div>

            <div className="customer-marquee space-y-4 overflow-hidden">
              {customerLogoRows.map((row, rowIndex) => (
                <div
                  key={`customer-row-${rowIndex}`}
                  className={`customer-marquee-track flex w-max items-center gap-4 ${
                    rowIndex % 2 === 1 ? "customer-marquee-track--reverse" : ""
                  }`}
                  style={{ animationDuration: `${44 + rowIndex * 7}s` }}
                >
                  {[...row, ...row, ...row].map((customer, index) => (
                    <div
                      key={`${customer.name}-${rowIndex}-${index}`}
                      className="group flex h-24 w-44 flex-shrink-0 items-center justify-center border border-mercedes-gray-200 bg-white px-5 transition-shadow hover:shadow-[0_18px_50px_rgba(0,0,0,0.08)]"
                      title={customer.name}
                    >
                      <img
                        src={customer.src}
                        alt={`${customer.name} logo`}
                        className="max-h-14 w-full object-contain opacity-75 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Location & Map Section */}
        <section id="location" className="py-24 bg-white">
          <div className="container-mercedes">
            {/* Section Header */}
            <div className="text-center mb-16">
              <span className="inline-block text-xs font-corp font-semibold tracking-[0.3em] uppercase text-mercedes-gray-500 mb-4">
                Kontak
              </span>
              <h2 className="text-3xl md:text-5xl font-corp font-light tracking-wide text-mercedes-gray-900 mb-6">
                Kunjungi Showroom Kami
              </h2>
              <div className="w-16 h-[2px] bg-mercedes-black mx-auto mb-8"></div>
              <p className="text-mercedes-gray-600 max-w-2xl mx-auto font-corp font-light text-lg leading-relaxed">
                Tim PT Citrakarya Pranata siap membantu kebutuhan penjualan,
                purna jual, dan pelatihan kendaraan niaga Mercedes-Benz.
              </p>
            </div>

            {/* Map and Contact Info Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Contact Information */}
              <div className="lg:col-span-1 bg-mercedes-gray-900 text-white p-10">
                <h3 className="text-xl font-corp font-semibold mb-8 tracking-wide">
                  PT Citrakarya Pranata
                </h3>

                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-mercedes-gray-800 flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-mercedes-silver"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-corp font-semibold text-sm uppercase tracking-wider text-mercedes-gray-400 mb-2">
                        Alamat
                      </h4>
                      <p className="font-corp font-light text-mercedes-gray-300 leading-relaxed">
                        {navigationConfig.contact.address}
                        <br />
                        Indonesia
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-mercedes-gray-800 flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-mercedes-silver"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-corp font-semibold text-sm uppercase tracking-wider text-mercedes-gray-400 mb-2">
                        Telepon
                      </h4>
                      <p className="font-corp font-light text-mercedes-gray-300">
                        <a
                          href={`tel:${navigationConfig.contact.phoneHref}`}
                          className="hover:text-white transition-colors"
                        >
                          T {navigationConfig.contact.phone}
                        </a>
                        <br />
                        <a
                          href={`tel:${navigationConfig.contact.emergencyPhoneHref}`}
                          className="hover:text-white transition-colors"
                        >
                          24H {navigationConfig.contact.emergencyPhone}
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-mercedes-gray-800 flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-mercedes-silver"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-corp font-semibold text-sm uppercase tracking-wider text-mercedes-gray-400 mb-2">
                        Jam Operasional
                      </h4>
                      <p className="font-corp font-light text-mercedes-gray-300 leading-relaxed">
                        Monday - Friday
                        <br />
                        08:00 - 17:00 WIB
                        <br />
                        Saturday
                        <br />
                        08:00 - 13:00 WIB
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-10 pt-8 border-t border-mercedes-gray-700">
                  <a
                    href="https://maps.google.com/?q=Mercedes-Benz+Bandung+PT+Citrakarya+Pranata"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full gap-2 px-6 py-4 bg-white text-mercedes-black font-corp font-semibold text-sm uppercase tracking-[0.1em] hover:bg-mercedes-gray-100 transition-colors duration-300"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                      />
                    </svg>
                    Buka Google Maps
                  </a>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="lg:col-span-2">
                <div className="w-full h-full min-h-[450px] bg-mercedes-gray-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.597604778595!2d107.66750130000001!3d-6.9386009!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e9e4fef5cc31%3A0x1559e3a1f8669b85!2sMercedes-Benz%20Bandung%20(PT%20Citrakarya%20Pranata)!5e0!3m2!1sid!2sid!4v1769415065609!5m2!1sid!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: "450px" }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Mercedes-Benz Bandung Location"
                    className="grayscale hover:grayscale-0 transition-all duration-500"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
