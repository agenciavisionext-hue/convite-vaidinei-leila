import React from 'react';
import { EVENT_CONFIG } from '../config/event';
import { Heart } from 'lucide-react';
import '../styles/footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          {/* Monograma */}
          <div className="footer-monogram-circle">
            <span>{EVENT_CONFIG.couple.monogram}</span>
          </div>

          {/* Nomes */}
          <h3 className="footer-names">{EVENT_CONFIG.couple.namesDisplay}</h3>

          {/* Data */}
          <p className="footer-date">{EVENT_CONFIG.dateTime.dateDots}</p>

          {/* Mensagem Final */}
          <p className="footer-final-message">
            “{EVENT_CONFIG.messages.footerFinalMessage}”
          </p>

          <div className="footer-divider" />

          {/* Nota de Carinho */}
          <p className="footer-heart-note">
            <Heart size={14} className="heart-icon-inline" />
            {EVENT_CONFIG.messages.footerHeartNote}
          </p>
        </div>
      </div>
    </footer>
  );
};
