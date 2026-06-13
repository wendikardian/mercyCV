const sparePartsAssets = import.meta.glob('../assets/spare-parts/**/*', {
  eager: true,
  query: '?url',
  import: 'default',
});

const sparepartImageAssets = import.meta.glob('../assets/images/sparepart/**/*', {
  eager: true,
  query: '?url',
  import: 'default',
});

const purnaJualAssets = {
  ...sparePartsAssets,
  ...sparepartImageAssets,
};

export const getPurnaJualAsset = (key) =>
  purnaJualAssets[`../assets/spare-parts/${key}`] ||
  purnaJualAssets[`../assets/images/sparepart/${key}`];

export const sparePartGallery = [
  { name: 'Dual Presure Gauge', image: '1.jpg' },
  { name: 'Vibration Damper Arocs', image: '2.jpg' },
  { name: 'Filter Cartridge', image: '21.png' },
  { name: 'Drum Brake Lining', image: '22.png' },
  { name: 'Multilayer Rubber Spring', image: '23.png' },
  { name: 'Parts Kit-Filter Element', image: '24.png' },
  { name: 'Filter Element', image: '25.png' },
  { name: 'Dryer Cartridge', image: '26.png' },
  { name: 'Slotted Nut', image: '27.png' },
  { name: 'ZB Tellerrad / with Pinion', image: '28.png' },
  // { name: 'Dual Pressure Gauge', image: 'dual-pressure-gauge.jpg', code: 'A0015427008' },
  // { name: 'Pulley', image: 'pulley.jpg', code: 'A3762057210' },
].map((item) => ({
  ...item,
  src: getPurnaJualAsset(item.image),
})).filter((item) => item.src);

export const purnaJualSections = {
  hero: {
    title: 'Layanan Purna Jual',
    subtitle: 'Dukungan resmi untuk menjaga produktivitas armada Mercedes-Benz Truck & Bus Anda.',
  },
  sparePart: {
    title: 'Genuine Spare Parts',
    description:
      'Original spare part membantu menjaga performa, daya tahan, dan keamanan kendaraan niaga Mercedes-Benz. Dapatkan dukungan suku cadang resmi melalui PT Citrakarya Pranata.',
    image: 'spare-parts-display.jpg',
    cta: {
      label: 'Tanya Sparepart',
      href: 'https://api.whatsapp.com/send?phone=6281120211274&text=Hai%2C%20saya%20mengetahui%20nomer%20ini%20dari%20Website%20CV%20PT%20Citrakarya%20Pranata%20dan%20ingin%20menanyakan%20tentang%20sparepart%20CV.%20Terima%20kasih',
    },
  },
  service: {
    title: 'Workshop & Service Support',
    description:
      'Layanan service resmi dengan teknisi bersertifikasi, peralatan modern, dan suku cadang asli Mercedes-Benz untuk menjaga performa optimal kendaraan Anda.',
    images: {
      wide: 'service-area-wide.jpg',
      detail: 'service-area-detail.jpg',
    },
    achievements: {
      title: 'Pencapaian Layanan Purna Jual',
      image: 'service-achievement.jpg',
    },
  },
};
