import React from 'react';
import { EVENT_CONFIG } from '../config/event';
import { Calendar, Clock, MapPin, Heart, ChevronDown } from 'lucide-react';
import '../styles/hero.css';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="hero-section">
      {/* Imagem de Fundo Hero com carregamento prioritário (LCP) */}
      <div className="hero-bg-wrapper">
        <img
          src={EVENT_CONFIG.assets.heroBg}
          alt="Espaço da celebração de casamento de Vaidinei & Leila"
          className="hero-bg-image"
          fetchPriority="high"
          loading="eager"
        />
        <div className="hero-overlay" />
      </div>

      <div className="hero-content container">
        {/* Tag / Pre-título */}
        <div className="hero-tag-badge">
          <span className="badge-line" />
          <span className="badge-text">{EVENT_CONFIG.messages.heroPreTitle}</span>
          <span className="badge-line" />
        </div>

        {/* Nomes dos Noivos */}
        <h1 className="hero-names">
          <span className="name-groom">{EVENT_CONFIG.couple.groom}</span>
          <span className="name-ampersand">&amp;</span>
          <span className="name-bride">{EVENT_CONFIG.couple.bride}</span>
        </h1>

        {/* Frase de Convite */}
        <p className="hero-invitation-phrase">
          {EVENT_CONFIG.messages.heroSubtitle}
        </p>

        {/* Card de Informações Rápidas (Data, Horário, Local) */}
        <div className="hero-info-bar">
          <div className="hero-info-item">
            <Calendar size={18} className="hero-info-icon" />
            <span className="hero-info-text">{EVENT_CONFIG.dateTime.dateShort}</span>
          </div>

          <div className="hero-info-separator" />

          <div className="hero-info-item">
            <Clock size={18} className="hero-info-icon" />
            <span className="hero-info-text">{EVENT_CONFIG.dateTime.timeFormatted}</span>
          </div>

          <div className="hero-info-separator" />

          <div className="hero-info-item">
            <MapPin size={18} className="hero-info-icon" />
            <span className="hero-info-text">{EVENT_CONFIG.venue.name}</span>
          </div>
        </div>

        {/* Botões de Ação */}
        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-gold btn-lg hero-btn-primary"
            onClick={() => scrollTo('rsvp')}
          >
            <Heart size={18} />
            Confirmar Presença
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-lg hero-btn-secondary"
            onClick={() => scrollTo('localizacao')}
          >
            <MapPin size={18} />
            Ver Local
          </button>
        </div>

        {/* Indicador de Rolagem */}
        <button
          type="button"
          className="hero-scroll-indicator"
          onClick={() => scrollTo('mensagem')}
          aria-label="Rolar para a próxima seção"
        >
          <span className="scroll-text">Conheça os detalhes</span>
          <ChevronDown size={20} className="scroll-arrow" />
        </button>
      </div>
    </section>
  );
};
