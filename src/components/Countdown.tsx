import React, { useState, useEffect } from 'react';
import { EVENT_CONFIG } from '../config/event';
import { downloadIcsFile, generateGoogleCalendarUrl } from '../lib/calendar';
import { Calendar, Clock, Download, ExternalLink, CalendarPlus } from 'lucide-react';
import '../styles/countdown.css';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export const Countdown: React.FC = () => {
  const [calendarMenuOpen, setCalendarMenuOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });

  useEffect(() => {
    const calculateTimeLeft = (): TimeLeft => {
      const target = new Date(EVENT_CONFIG.dateTime.targetIso).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isPast: false,
      };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const padZero = (n: number) => n.toString().padStart(2, '0');

  return (
    <section id="data-contagem" className="section countdown-section">
      <div className="container container-narrow">
        <div className="countdown-card card">
          <div className="countdown-header">
            <span className="section-tag">
              <Clock size={14} className="tag-icon" />
              Contagem Regressiva
            </span>
            <h2 className="countdown-title">Falta pouco para o grande dia</h2>
            <div className="countdown-date-badge">
              <Calendar size={18} className="badge-icon" />
              <span>{EVENT_CONFIG.dateTime.dateFormatted} às {EVENT_CONFIG.dateTime.timeFormatted}</span>
            </div>
          </div>

          {timeLeft.isPast ? (
            <div className="countdown-past-message">
              <h3 className="past-title">O grande dia chegou! 🎉</h3>
              <p className="past-text">
                Estamos celebrando este momento inesquecível de muito amor e alegria.
              </p>
            </div>
          ) : (
            <div className="countdown-grid" role="timer" aria-live="polite">
              <div className="countdown-box">
                <span className="countdown-number">{padZero(timeLeft.days)}</span>
                <span className="countdown-label">Dias</span>
              </div>
              <span className="countdown-separator">:</span>
              <div className="countdown-box">
                <span className="countdown-number">{padZero(timeLeft.hours)}</span>
                <span className="countdown-label">Horas</span>
              </div>
              <span className="countdown-separator">:</span>
              <div className="countdown-box">
                <span className="countdown-number">{padZero(timeLeft.minutes)}</span>
                <span className="countdown-label">Minutos</span>
              </div>
              <span className="countdown-separator">:</span>
              <div className="countdown-box">
                <span className="countdown-number">{padZero(timeLeft.seconds)}</span>
                <span className="countdown-label">Segundos</span>
              </div>
            </div>
          )}

          {/* Botão de Adicionar ao Calendário com Menu */}
          <div className="calendar-action-wrapper">
            <div className="calendar-dropdown-container">
              <button
                type="button"
                className="btn btn-outline-gold calendar-main-btn"
                onClick={() => setCalendarMenuOpen(!calendarMenuOpen)}
                aria-expanded={calendarMenuOpen}
                aria-haspopup="true"
              >
                <CalendarPlus size={18} />
                Adicionar ao meu calendário
              </button>

              {calendarMenuOpen && (
                <div className="calendar-dropdown-menu animate-fade-in">
                  <a
                    href={generateGoogleCalendarUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="calendar-menu-item"
                    onClick={() => setCalendarMenuOpen(false)}
                  >
                    <ExternalLink size={16} />
                    <span>Google Agenda</span>
                  </a>
                  <button
                    type="button"
                    className="calendar-menu-item"
                    onClick={() => {
                      downloadIcsFile();
                      setCalendarMenuOpen(false);
                    }}
                  >
                    <Download size={16} />
                    <span>Apple / Outlook (.ics)</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
