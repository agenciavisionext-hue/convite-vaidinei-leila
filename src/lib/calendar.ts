import { EVENT_CONFIG } from '../config/event';

/**
 * Utilitários para adicionar o casamento ao calendário pessoal dos convidados (.ics e Google Calendar).
 */

export function generateGoogleCalendarUrl(): string {
  const startDate = new Date(EVENT_CONFIG.dateTime.targetIso);
  // Duração estimada: 6 horas de festa
  const endDate = new Date(startDate.getTime() + 6 * 60 * 60 * 1000);

  const formatGCalDate = (date: Date) => {
    return date.toISOString().replace(/-|:|\.\d+/g, '');
  };

  const title = `Casamento de ${EVENT_CONFIG.couple.namesDisplay}`;
  const details = `${EVENT_CONFIG.messages.heroSubtitle}\n\nLocal: ${EVENT_CONFIG.venue.name}\nEndereço: ${EVENT_CONFIG.venue.fullAddress}`;
  const location = `${EVENT_CONFIG.venue.name}, ${EVENT_CONFIG.venue.fullAddress}`;

  const datesParam = `${formatGCalDate(startDate)}/${formatGCalDate(endDate)}`;

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    title
  )}&dates=${datesParam}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(
    location
  )}&sf=true&output=xml`;
}

export function downloadIcsFile(): void {
  const startDate = new Date(EVENT_CONFIG.dateTime.targetIso);
  const endDate = new Date(startDate.getTime() + 6 * 60 * 60 * 1000);

  const formatIcsDate = (date: Date) => {
    return date.toISOString().replace(/-|:|\.\d+/g, '');
  };

  const title = `Casamento de ${EVENT_CONFIG.couple.namesDisplay}`;
  const description = `${EVENT_CONFIG.messages.heroSubtitle}\\n\\nLocal: ${EVENT_CONFIG.venue.name}\\nEndereço: ${EVENT_CONFIG.venue.fullAddress}`;
  const location = `${EVENT_CONFIG.venue.name}, ${EVENT_CONFIG.venue.fullAddress}`;
  const now = formatIcsDate(new Date());

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Casamento Vaidinei & Leila//PT-BR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:casamento-vaidinei-leila-${startDate.getTime()}@convite`,
    `DTSTAMP:${now}`,
    `DTSTART:${formatIcsDate(startDate)}`,
    `DTEND:${formatIcsDate(endDate)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'STATUS:CONFIRMED',
    'SEQUENCE:0',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', `casamento-${EVENT_CONFIG.couple.groom.toLowerCase()}-${EVENT_CONFIG.couple.bride.toLowerCase()}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
