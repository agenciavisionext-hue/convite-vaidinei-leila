import React from 'react';
import { EVENT_CONFIG } from '../config/event';
import { Heart, Sparkles } from 'lucide-react';
import '../styles/couple-message.css';

export const CoupleMessage: React.FC = () => {
  return (
    <section id="mensagem" className="section couple-section">
      <div className="container">
        <div className="couple-grid">
          {/* Coluna Visual Editorial */}
          <div className="couple-visual">
            <div className="image-frame-editorial">
              <img
                src={EVENT_CONFIG.assets.editorialFloral}
                alt="Arranjo floral elegante do casamento"
                className="couple-image"
                loading="lazy"
              />
              <div className="image-badge-monogram">
                <span className="badge-monogram-text">{EVENT_CONFIG.couple.monogram}</span>
              </div>
            </div>
          </div>

          {/* Coluna Texto / Mensagem dos Noivos */}
          <div className="couple-content">
            <div className="couple-header">
              <span className="section-tag">
                <Sparkles size={14} className="tag-icon" />
                Nossa História
              </span>
              <h2 className="couple-title">{EVENT_CONFIG.messages.coupleTitle}</h2>
              <div className="couple-divider">
                <span className="divider-line" />
                <Heart size={16} className="divider-heart" />
                <span className="divider-line" />
              </div>
            </div>

            <blockquote className="couple-quote">
              <p className="couple-text">
                “{EVENT_CONFIG.messages.coupleMessage}”
              </p>
            </blockquote>

            <div className="couple-signature">
              <span className="signature-names">{EVENT_CONFIG.couple.namesDisplay}</span>
              <span className="signature-role">Os Noivos</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
