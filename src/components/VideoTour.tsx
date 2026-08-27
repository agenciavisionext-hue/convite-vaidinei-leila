import React from 'react';
import { EVENT_CONFIG } from '../config/event';
import { Video, Sparkles } from 'lucide-react';
import '../styles/video-tour.css';

export const VideoTour: React.FC = () => {
  return (
    <section id="conheca-o-local" className="section video-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">
            <Video size={14} className="tag-icon" />
            Tour em Vídeo
          </span>
          <h2 className="section-title">{EVENT_CONFIG.messages.videoTitle}</h2>
          <p className="section-subtitle">
            {EVENT_CONFIG.messages.videoSubtitle}
          </p>
        </div>

        <div className="video-card-wrapper">
          <div className="video-card card">
            <div className="video-player-container">
              <video
                className="video-player"
                controls
                playsInline
                preload="metadata"
                poster={EVENT_CONFIG.assets.galleryGourmet}
                aria-label="Vídeo tour pelo local do casamento Cellebration Festas & Eventos"
              >
                <source src={EVENT_CONFIG.assets.videoTour} type="video/mp4" />
                Seu navegador não suporta a reprodução deste vídeo.
              </video>
            </div>

            <div className="video-card-footer">
              <div className="video-card-badge">
                <Sparkles size={16} className="badge-icon" />
                <span>Cellebration Festas &amp; Eventos</span>
              </div>
              <p className="video-card-caption">
                Piscina, lounge externo, área gourmet e salão climatizado decorado para uma noite memorável.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
