import React, { useState, useEffect, useCallback } from 'react';
import { EVENT_CONFIG } from '../config/event';
import { Images, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import '../styles/gallery.css';

interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  title: string;
  tag: string;
  isWide?: boolean;
}

export const Gallery: React.FC = () => {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      src: EVENT_CONFIG.assets.galleryPoolDeck,
      alt: 'Piscina e deck integrado do local',
      title: 'Piscina & Deck Iluminado',
      tag: 'Área Externa',
      isWide: true,
    },
    {
      id: 2,
      src: EVENT_CONFIG.assets.galleryLounge,
      alt: 'Lounge externo acolhedor com paisagismo e iluminação cênica',
      title: 'Lounge Externo & Conforto',
      tag: 'Ambiente',
    },
    {
      id: 3,
      src: EVENT_CONFIG.assets.galleryGourmet,
      alt: 'Espaço gourmet amplo e moderno',
      title: 'Espaço Gourmet & Bar',
      tag: 'Recepção',
    },
    {
      id: 4,
      src: EVENT_CONFIG.assets.galleryTables,
      alt: 'Salão principal com mesas e cadeiras elegantes',
      title: 'Salão Principal & Mesas',
      tag: 'Salão',
    },
    {
      id: 5,
      src: EVENT_CONFIG.assets.editorialFloral,
      alt: 'Decoração com arranjos florais sofisticados',
      title: 'Arranjos & Detalhes Florais',
      tag: 'Decoração',
    },
  ];

  const openLightbox = (index: number) => {
    setActivePhotoIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setActivePhotoIndex(null);
    document.body.style.overflow = '';
  }, []);

  const showNext = useCallback(() => {
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((prev) => (prev! + 1) % galleryItems.length);
    }
  }, [activePhotoIndex, galleryItems.length]);

  const showPrev = useCallback(() => {
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((prev) => (prev! - 1 + galleryItems.length) % galleryItems.length);
    }
  }, [activePhotoIndex, galleryItems.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, closeLightbox, showNext, showPrev]);

  return (
    <section id="galeria" className="section gallery-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">
            <Images size={14} className="tag-icon" />
            Galeria de Fotos
          </span>
          <h2 className="section-title">{EVENT_CONFIG.messages.galleryTitle}</h2>
          <p className="section-subtitle">
            {EVENT_CONFIG.messages.gallerySubtitle}
          </p>
        </div>

        {/* Grid de Fotos */}
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-card ${item.isWide ? 'gallery-card-wide' : ''}`}
              onClick={() => openLightbox(index)}
              aria-label={`Ver foto ampliada: ${item.title}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="gallery-image"
                loading="lazy"
              />
              <div className="gallery-card-overlay">
                <span className="gallery-badge">{item.tag}</span>
                <h3 className="gallery-card-title">{item.title}</h3>
                <span className="gallery-zoom-icon">
                  <ZoomIn size={20} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal Lightbox Interativo */}
      {activePhotoIndex !== null && (
        <div
          className="lightbox-backdrop animate-fade-in"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador de fotos em alta resolução"
        >
          <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-btn lightbox-close-btn"
              onClick={closeLightbox}
              aria-label="Fechar visualizador de fotos"
            >
              <X size={24} />
            </button>

            <button
              type="button"
              className="lightbox-btn lightbox-prev-btn"
              onClick={showPrev}
              aria-label="Foto anterior"
            >
              <ChevronLeft size={28} />
            </button>

            <button
              type="button"
              className="lightbox-btn lightbox-next-btn"
              onClick={showNext}
              aria-label="Próxima foto"
            >
              <ChevronRight size={28} />
            </button>

            <div className="lightbox-content">
              <img
                src={galleryItems[activePhotoIndex].src}
                alt={galleryItems[activePhotoIndex].alt}
                className="lightbox-image"
              />
              <div className="lightbox-caption">
                <span className="lightbox-tag">{galleryItems[activePhotoIndex].tag}</span>
                <h4 className="lightbox-title">{galleryItems[activePhotoIndex].title}</h4>
                <p className="lightbox-desc">{galleryItems[activePhotoIndex].alt}</p>
                <span className="lightbox-counter">
                  {activePhotoIndex + 1} de {galleryItems.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
