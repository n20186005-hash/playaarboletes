'use client';

import { useTranslations } from 'next-intl';
import { useState, useCallback } from 'react';

const photoFiles = [
  'playa-arboletes (1).jpg',
  'playa-arboletes (2).jpg',
  'playa-arboletes (3).jpg',
  'playa-arboletes (4).jpg',
  'playa-arboletes (5).jpg',
  'playa-arboletes (6).jpg',
  'playa-arboletes (7).jpg',
  'playa-arboletes (8).jpg',
  'playa-arboletes (9).jpg',
  'playa-arboletes (10).jpg',
  'playa-arboletes (11).jpg',
  'playa-arboletes (12).jpg',
  'playa-arboletes (13).jpg',
  'playa-arboletes (14).jpg',
  'playa-arboletes (15).jpg',
  'playa-arboletes (16).jpg',
  'playa-arboletes (17).jpg',
  'playa-arboletes (18).jpg',
  'playa-arboletes (19).jpg',
  'playa-arboletes (20).jpg',
];

type Category = { name: string; description: string; range: [number, number] };

export default function Gallery() {
  const t = useTranslations('gallery');
  const accessibility = useTranslations('accessibility');
  const captions = t.raw('captions') as string[];
  const categories = t.raw('categories') as Category[];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const photos = photoFiles.map((file, i) => ({
    src: `/gallery/${file}`,
    alt: captions?.[i] || `Playa Arboletes ${i + 1}`,
    index: i,
  }));

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  }, [photos.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  }, [photos.length]);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setIsLightboxOpen(true);
  };
  const closeLightbox = () => setIsLightboxOpen(false);

  return (
    <>
      <section id="gallery" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-6xl mx-auto">
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold mb-2"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('title')}
          </h2>
          <p className="mb-8" style={{ color: 'var(--text-muted)' }}>{t('subtitle')}</p>
          <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

          <div className="space-y-12">
            {categories.map((cat, ci) => {
              const [start, end] = cat.range;
              const catPhotos = photos.filter((p) => p.index >= start && p.index < end);
              return (
                <div key={ci}>
                  <div className="mb-4">
                    <h3
                      className="font-display text-xl sm:text-2xl font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {cat.name}
                    </h3>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{cat.description}</p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                    {catPhotos.map((photo, i) => (
                      <div
                        key={photo.index}
                        className={`gallery-item relative group cursor-pointer ${ci === 0 && i === 0 ? 'col-span-2 row-span-2' : ''}`}
                        onClick={() => openLightbox(photo.index)}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="w-full h-full object-cover rounded-lg"
                          style={{ minHeight: ci === 0 && i === 0 ? '400px' : '180px' }}
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors rounded-lg flex items-end">
                          <p className="text-white text-sm p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            {photo.alt}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center mt-8">
            <a
              href="https://maps.app.goo.gl/nnGnF5BeadJKB52q9"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              {t('viewAll')}
            </a>
          </div>
        </div>
      </section>

      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            aria-label={accessibility('closePhoto')}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
            className="absolute left-4 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            aria-label={accessibility('previousPhoto')}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <img
            src={photos[currentIndex].src}
            alt={photos[currentIndex].alt}
            className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            className="absolute right-4 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            aria-label={accessibility('nextPhoto')}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
            {currentIndex + 1} / {photos.length}
          </div>
        </div>
      )}
    </>
  );
}
