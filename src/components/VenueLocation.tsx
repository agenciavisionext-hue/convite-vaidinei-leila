import React from 'react';
import { EVENT_CONFIG } from '../config/event';
import { MapPin, Navigation, Calendar, Clock, Sparkles } from 'lucide-react';
import '../styles/venue-location.css';

export const VenueLocation: React.FC = () => {
  return (
    <section id="localizacao" className="section venue-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">
            <MapPin size={14} className="tag-icon" />
            Local do Evento
          </span>
          <h2 className="section-title">{EVENT_CONFIG.messages.venueTitle}</h2>
          <p className="section-subtitle">
            {EVENT_CONFIG.messages.venueSubtitle}
          </p>
        </div>

        <div className="venue-grid">
          {/* Card com Foto da Fachada e Detalhes */}
          <div className="venue-info-card card">
            <div className="venue-image-wrapper">
              <img
                src={EVENT_CONFIG.assets.venueFacade}
                alt={`Fachada de ${EVENT_CONFIG.venue.name}`}
                className="venue-image"
                loading="lazy"
              />
              <div className="venue-badge">
                <Sparkles size={14} />
                <span>Espaço Selecionado</span>
              </div>
            </div>

            <div className="venue-card-body">
              <h3 className="venue-name">{EVENT_CONFIG.venue.name}</h3>
              
              <div className="venue-address-block">
                <MapPin size={20} className="venue-pin-icon" />
                <address className="venue-address-text">
                  {EVENT_CONFIG.venue.fullAddress}
                </address>
              </div>

              <div className="venue-meta-items">
                <div className="venue-meta-item">
                  <Calendar size={16} className="meta-icon" />
                  <span>{EVENT_CONFIG.dateTime.dateFormatted}</span>
                </div>
                <div className="venue-meta-item">
                  <Clock size={16} className="meta-icon" />
                  <span>Recepção e Início às {EVENT_CONFIG.dateTime.timeFormatted}</span>
                </div>
              </div>

              {/* Botão de Traçar Rota em Destaque */}
              <div className="venue-action">
                <a
                  href={EVENT_CONFIG.venue.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg venue-route-btn"
                >
                  <Navigation size={20} />
                  Traçar rota no Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Mapa Incorporado Responsivo */}
          <div className="venue-map-container card">
            <iframe
              title={`Mapa de localização para ${EVENT_CONFIG.venue.name}`}
              src={EVENT_CONFIG.venue.googleMapsEmbedUrl}
              className="venue-iframe-map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="map-tap-hint">
              <span>Toque para interagir com o mapa</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
