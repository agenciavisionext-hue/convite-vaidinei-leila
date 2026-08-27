import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import '../styles/floating-rsvp.css';

export const FloatingRSVP: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 0.8;
      const rsvpEl = document.getElementById('rsvp');
      let isNearRsvp = false;

      if (rsvpEl) {
        const rect = rsvpEl.getBoundingClientRect();
        // Se a seção de RSVP já está na tela, esconde o botão flutuante para evitar duplicidade
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          isNearRsvp = true;
        }
      }

      setVisible(window.scrollY > heroHeight && !isNearRsvp);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToRSVP = () => {
    const el = document.getElementById('rsvp');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!visible) return null;

  return (
    <div className="floating-rsvp-wrapper animate-fade-in">
      <button
        type="button"
        className="btn btn-gold floating-rsvp-btn"
        onClick={scrollToRSVP}
        aria-label="Rolar para confirmar presença"
      >
        <Heart size={18} className="floating-heart-icon" />
        <span>Confirmar Presença</span>
      </button>
    </div>
  );
};
