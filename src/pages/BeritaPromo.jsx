import React, { useMemo, useState } from 'react';
import { ArrowLeft, CalendarDays, Image as ImageIcon, X } from 'lucide-react';
import { getNewsPromoAsset, newsPromoMeta, newsPromoPosts } from '../data/newsPromo';

const yearOrder = ['2026', '2025', '2024', '2023', '2022', 'Activity'];

const ArticleCard = ({ post, onImageClick }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const heroImage = post.images.map(getNewsPromoAsset).find(Boolean);
  const gallery = post.images.map(getNewsPromoAsset).filter(Boolean).slice(0, isExpanded ? 8 : 4);

  return (
    <article className="border border-mercedes-gray-200 bg-white">
      {heroImage && (
        <button
          type="button"
          onClick={() => onImageClick(heroImage, post.title)}
          className="block aspect-[16/9] w-full overflow-hidden bg-mercedes-gray-100 text-left"
          aria-label={`Perbesar gambar ${post.title}`}
        >
          <img
            src={heroImage}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            loading="lazy"
          />
        </button>
      )}

      <div className="p-6 md:p-8">
        <div className="mb-4 flex flex-wrap items-center gap-4 text-xs font-corp uppercase tracking-[0.18em] text-mercedes-gray-500">
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-4 w-4" />
            {post.year}
          </span>
          {post.images.length > 0 && (
            <span className="inline-flex items-center gap-2">
              <ImageIcon className="h-4 w-4" />
              {post.images.length} foto
            </span>
          )}
        </div>

        <h2 className="mb-4 text-2xl font-corp font-semibold leading-tight text-mercedes-gray-900 md:text-3xl">
          {post.title}
        </h2>

        <p className="mb-6 text-base font-corp font-light leading-relaxed text-mercedes-gray-600">
          {post.excerpt}
        </p>

        {isExpanded && (
          <div
            className="news-promo-content mb-6 space-y-4 border-t border-mercedes-gray-200 pt-6 text-mercedes-gray-700"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        )}

        {gallery.length > 1 && (
          <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {gallery.map((image, index) => (
              <button
                key={`${post.id}-${index}`}
                type="button"
                onClick={() => onImageClick(image, `${post.title} ${index + 1}`)}
                className="aspect-square overflow-hidden bg-mercedes-gray-100 text-left"
                aria-label={`Perbesar gambar ${post.title} ${index + 1}`}
              >
                <img
                  src={image}
                  alt={`${post.title} ${index + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsExpanded((value) => !value)}
          className="inline-flex items-center border border-mercedes-gray-900 px-5 py-3 text-sm font-corp font-semibold uppercase tracking-[0.14em] text-mercedes-gray-900 transition-colors hover:bg-mercedes-gray-900 hover:text-white"
        >
          {isExpanded ? 'Tutup Detail' : 'Baca Detail'}
        </button>
      </div>
    </article>
  );
};

export const BeritaPromo = () => {
  const [activeYear, setActiveYear] = useState('Semua');
  const [lightbox, setLightbox] = useState(null);

  const years = useMemo(() => {
    const available = [...new Set(newsPromoPosts.map((post) => post.year))];
    return ['Semua', ...yearOrder.filter((year) => available.includes(year))];
  }, []);

  const posts = activeYear === 'Semua'
    ? newsPromoPosts
    : newsPromoPosts.filter((post) => post.year === activeYear);

  return (
    <main className="bg-mercedes-gray-50">
      <section className="bg-mercedes-black pb-16 pt-28 text-white md:pt-36">
        <div className="container-mercedes">
          <a
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-corp text-mercedes-gray-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
          </a>

          <span className="mb-4 block text-xs font-corp font-semibold uppercase tracking-[0.35em] text-mercedes-gray-400">
            PT Citrakarya Pranata
          </span>
          <h1 className="max-w-4xl text-4xl font-corp font-light leading-tight tracking-wide md:text-6xl">
            Berita & Promo
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-corp font-light leading-relaxed text-mercedes-gray-300">
            Dokumentasi aktivitas, penghargaan, handover, promo, dan layanan Mercedes-Benz Truck & Bus.
          </p>
        </div>
      </section>

      <section className="border-b border-mercedes-gray-200 bg-white">
        <div className="container-mercedes flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm font-corp text-mercedes-gray-500">
            {newsPromoMeta.postCount} konten tersusun, {newsPromoMeta.assetCount} aset gambar dipindahkan.
          </p>
          <div className="flex flex-wrap gap-2">
            {years.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => setActiveYear(year)}
                className={`px-4 py-2 text-sm font-corp transition-colors ${
                  activeYear === year
                    ? 'bg-mercedes-black text-white'
                    : 'bg-mercedes-gray-100 text-mercedes-gray-700 hover:bg-mercedes-gray-200'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container-mercedes py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {posts.map((post) => (
            <ArticleCard
              key={post.id}
              post={post}
              onImageClick={(src, alt) => setLightbox({ src, alt })}
            />
          ))}
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white hover:text-mercedes-black"
            aria-label="Tutup gambar"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-h-[88vh] max-w-[94vw] object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
};

export default BeritaPromo;
