import React, { useState, useEffect } from 'react';
import { EVENT_CONFIG } from '../config/event';
import { Heart, Menu, X } from 'lucide-react';
import '../styles/navbar.css';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <a
          href="#inicio"
          onClick={(e) => scrollToSection(e, 'inicio')}
          className="header-brand"
          aria-label="Ir para o início"
        >
          <span className="brand-monogram">{EVENT_CONFIG.couple.monogram}</span>
          <span className="brand-names">{EVENT_CONFIG.couple.namesDisplay}</span>
        </a>

        {/* Menu Desktop */}
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#inicio" onClick={(e) => scrollToSection(e, 'inicio')}>
            Início
          </a>
          <a href="#mensagem" onClick={(e) => scrollToSection(e, 'mensagem')}>
            O Casamento
          </a>
          <a href="#conheca-o-local" onClick={(e) => scrollToSection(e, 'conheca-o-local')}>
            O Espaço
          </a>
          <a href="#galeria" onClick={(e) => scrollToSection(e, 'galeria')}>
            Galeria
          </a>
          <a href="#localizacao" onClick={(e) => scrollToSection(e, 'localizacao')}>
            Local
          </a>
          <a
            href="#rsvp"
            onClick={(e) => scrollToSection(e, 'rsvp')}
            className="nav-rsvp-btn"
          >
            <Heart size={14} className="heart-icon" />
            Confirmar Presença
          </a>
        </nav>

        {/* Botão Hambúrguer Mobile */}
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Drawer Mobile */}
      {mobileMenuOpen && (
        <div className="mobile-drawer animate-fade-in">
          <nav className="mobile-nav" aria-label="Navegação mobile">
            <a href="#inicio" onClick={(e) => scrollToSection(e, 'inicio')}>
              Início
            </a>
            <a href="#mensagem" onClick={(e) => scrollToSection(e, 'mensagem')}>
              O Casamento
            </a>
            <a href="#conheca-o-local" onClick={(e) => scrollToSection(e, 'conheca-o-local')}>
              O Espaço
            </a>
            <a href="#galeria" onClick={(e) => scrollToSection(e, 'galeria')}>
              Galeria
            </a>
            <a href="#localizacao" onClick={(e) => scrollToSection(e, 'localizacao')}>
              Local
            </a>
            <a
              href="#rsvp"
              onClick={(e) => scrollToSection(e, 'rsvp')}
              className="btn btn-primary btn-sm mobile-rsvp-cta"
            >
              <Heart size={16} />
              Confirmar Presença
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
