import { getPurnaJualAsset, purnaJualSections, sparePartGallery } from '../data/purnaJual';

const serviceFeatures = [
  'Teknisi bersertifikasi Mercedes-Benz',
  'Dukungan genuine parts',
  'Peralatan service kendaraan niaga',
  'Konsultasi perawatan armada',
];

export default function PurnaJual() {
  const { hero, sparePart, service } = purnaJualSections;
  const heroImage = getPurnaJualAsset('spare-parts-hero.jpg');
  const sparePartImage = getPurnaJualAsset(sparePart.image);
  const serviceWide = getPurnaJualAsset(service.images.wide);
  const serviceDetail = getPurnaJualAsset(service.images.detail);
  const achievementImage = getPurnaJualAsset(service.achievements.image);

  return (
    <div className="bg-white text-mercedes-gray-900">
      <section className="relative min-h-[520px] overflow-hidden bg-mercedes-black">
        <img
          src={heroImage}
          alt="Layanan Purna Jual Mercedes-Benz"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-mercedes-black to-transparent" />

        <div className="container-mercedes relative z-10 flex min-h-[520px] items-center">
          <div className="max-w-3xl py-24 text-white">
            <span className="mb-5 block text-xs font-corp font-semibold uppercase tracking-[0.35em] text-mercedes-silver">
              Purna Jual Commercial Vehicle
            </span>
            <h1 className="mb-6 text-4xl font-corp font-light leading-tight tracking-wide md:text-6xl">
              {hero.title}
            </h1>
            <p className="max-w-2xl text-lg font-corp font-light leading-relaxed text-mercedes-gray-200">
              {hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-mercedes-black py-16 text-white">
        <div className="container-mercedes">
          <div className="grid grid-cols-1 gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-4">
            {serviceFeatures.map((feature, index) => (
              <div key={feature} className="bg-mercedes-black p-6">
                <span className="mb-6 block text-xs font-corp text-mercedes-gray-500">
                  0{index + 1}
                </span>
                <p className="font-corp text-base leading-relaxed text-mercedes-gray-200">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-mercedes">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="mb-4 block text-xs font-corp font-semibold uppercase tracking-[0.3em] text-mercedes-gray-500">
                Genuine Parts
              </span>
              <h2 className="mb-6 text-3xl font-corp font-light leading-tight text-mercedes-gray-900 md:text-5xl">
                {sparePart.title}
              </h2>
              <div className="mb-8 h-[2px] w-16 bg-mercedes-black" />
              <p className="mb-8 text-lg font-corp font-light leading-relaxed text-mercedes-gray-600">
                {sparePart.description}
              </p>
              <a
                href={sparePart.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-mercedes-black px-8 py-4 text-sm font-corp font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-mercedes-gray-800"
              >
                {sparePart.cta.label}
              </a>
            </div>

            <div className="overflow-hidden border border-mercedes-gray-200 bg-mercedes-gray-50">
              <img
                src={sparePartImage}
                alt="Spare parts Mercedes-Benz"
                className="h-full min-h-[360px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mercedes-gray-100 py-24">
        <div className="container-mercedes">
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="mb-4 block text-xs font-corp font-semibold uppercase tracking-[0.3em] text-mercedes-gray-500">
                Sparepart Gallery
              </span>
              <h2 className="text-3xl font-corp font-light leading-tight text-mercedes-gray-900 md:text-5xl">
                Pilihan Sparepart Mercedes-Benz
              </h2>
            </div>
            <p className="max-w-xl font-corp font-light leading-relaxed text-mercedes-gray-600">
              Gambar sparepart dari asset project ditampilkan sebagai katalog visual untuk membantu pelanggan mengenali kebutuhan suku cadang.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sparePartGallery.map((part) => (
              <article
                key={`${part.image}-${part.name}`}
                className="group overflow-hidden border border-mercedes-gray-200 bg-white"
              >
                <div className="flex aspect-square items-center justify-center overflow-hidden bg-white">
                  <img
                    src={part.src}
                    alt={part.name}
                    className="h-full w-full scale-80 object-cover object-center transition-transform duration-500 group-hover:scale-125"
                    loading="lazy"
                  />
                </div>
                <div className="border-t border-mercedes-gray-200 p-5">
                  {part.code && (
                    <span className="mb-2 block text-xs font-corp uppercase tracking-[0.18em] text-mercedes-gray-500">
                      {part.code}
                    </span>
                  )}
                  <h3 className="text-base font-corp font-semibold text-mercedes-gray-900">
                    {part.name}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-mercedes">
          <div className="mb-12 max-w-2xl">
            <span className="mb-4 block text-xs font-corp font-semibold uppercase tracking-[0.3em] text-mercedes-gray-500">
              Service
            </span>
            <h2 className="mb-6 text-3xl font-corp font-light leading-tight text-mercedes-gray-900 md:text-5xl">
              {service.title}
            </h2>
            <div className="mb-8 h-[2px] w-16 bg-mercedes-black" />
            <p className="text-lg font-corp font-light leading-relaxed text-mercedes-gray-600">
              {service.description}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <img
              src={serviceWide}
              alt="Service area Mercedes-Benz"
              className="h-80 w-full border border-mercedes-gray-200 object-cover lg:h-[460px]"
              loading="lazy"
            />
            <img
              src={serviceDetail}
              alt="Detail service area"
              className="h-80 w-full border border-mercedes-gray-200 object-cover lg:h-[460px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="bg-mercedes-gray-900 py-24 text-white">
        <div className="container-mercedes">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="overflow-hidden border border-white/10">
              <img
                src={achievementImage}
                alt={service.achievements.title}
                className="h-full min-h-[340px] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <span className="mb-4 block text-xs font-corp font-semibold uppercase tracking-[0.3em] text-mercedes-gray-400">
                Achievement
              </span>
              <h2 className="mb-6 text-3xl font-corp font-light leading-tight md:text-5xl">
                {service.achievements.title}
              </h2>
              <div className="mb-8 h-[2px] w-16 bg-white" />
              <p className="text-lg font-corp font-light leading-relaxed text-mercedes-gray-300">
                PT Citrakarya Pranata secara konsisten meraih penghargaan atas kualitas
                layanan purna jual, menjadi bukti dedikasi tim dalam memberikan standar
                pelayanan terbaik untuk seluruh pelanggan Mercedes-Benz Truck &amp; Bus.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
