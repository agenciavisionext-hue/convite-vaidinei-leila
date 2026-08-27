import { EventConfig } from '../types/rsvp';

/**
 * ==============================================================================
 * ARQUIVO CENTRAL DE CONFIGURAÇÃO DO EVENTO — CASAMENTO VAIDINEI & LEILA
 * ==============================================================================
 * Todos os dados editáveis do casamento estão centralizados neste arquivo.
 * Quando os noivos enviarem as informações definitivas (data, horário, endereço real, etc.),
 * basta alterar os valores aqui abaixo — nenhum componente precisa ser editado.
 * ==============================================================================
 */

// Helper para gerar URL de traçar rota no Google Maps
const formatGoogleMapsDirectionsUrl = (destination: string) => {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
};

// Helper para gerar URL segura de Embed do Google Maps (sem chave paga necessária)
const formatGoogleMapsEmbedUrl = (query: string) => {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
};

// [ENDEREÇO REAL DO LOCAL]
const VENUE_ADDRESS = 'R. Mal. Taumaturgo, 1458';
const VENUE_NEIGHBORHOOD = 'Conj. Jamari';
const VENUE_CITY = 'Porto Velho';
const VENUE_STATE = 'RO';
const VENUE_CEP = '76812-374';
const VENUE_FULL_ADDRESS = `${VENUE_ADDRESS} - ${VENUE_NEIGHBORHOOD}, ${VENUE_CITY} - ${VENUE_STATE}, ${VENUE_CEP}`;
const VENUE_NAME = 'Cellebration Festas & Eventos';

export const EVENT_CONFIG: EventConfig = {
  couple: {
    groom: 'Vaidinei',
    bride: 'Leila',
    fullNameGroom: 'Vaidinei',
    fullNameBride: 'Leila',
    namesDisplay: 'Vaidinei & Leila',
    monogram: 'V & L',
  },

  dateTime: {
    // [PLACEHOLDER DA PRÉVIA] Data ISO: 20/12/2026 às 19h30 (Fuso horário de Rondônia UTC-4)
    targetIso: '2026-12-20T19:30:00-04:00',
    dateFormatted: '20 de dezembro de 2026',
    dateShort: '20 • 12 • 2026',
    dateDots: '20.12.2026',
    timeFormatted: '19h30',
    // [PLACEHOLDER DA PRÉVIA] Prazo limite para resposta do RSVP
    rsvpDeadline: '10 de dezembro de 2026',
    rsvpDeadlineIso: '2026-12-10T23:59:59-04:00',
  },

  venue: {
    name: VENUE_NAME,
    address: `${VENUE_ADDRESS} - ${VENUE_NEIGHBORHOOD}`,
    city: VENUE_CITY,
    state: VENUE_STATE,
    fullAddress: VENUE_FULL_ADDRESS,
    // Embed dinâmico do Google Maps apontando para o endereço exato
    googleMapsEmbedUrl: formatGoogleMapsEmbedUrl(VENUE_FULL_ADDRESS),
    // Link direto para abrir aplicativo/navegador traçando rota
    googleMapsDirectionsUrl: formatGoogleMapsDirectionsUrl(VENUE_FULL_ADDRESS),
  },

  messages: {
    heroPreTitle: 'Nosso Casamento',
    heroSubtitle: 'Com alegria, convidamos você para celebrar o nosso casamento.',
    coupleTitle: 'Um dia para guardar para sempre',
    coupleMessage:
      'Chegou o momento de celebrar o amor e tudo o que construímos juntos. Será uma alegria imensa compartilhar esse dia tão especial com pessoas queridas como você.',
    videoTitle: 'Conheça o local da nossa celebração',
    videoSubtitle:
      'Preparamos tudo para receber você com carinho. Veja um pouco do espaço onde vamos celebrar este momento.',
    galleryTitle: 'Detalhes do Nosso Espaço',
    gallerySubtitle:
      'Cada cantinho foi pensado para acolher nossos convidados com conforto, beleza e boas memórias.',
    venueTitle: 'Local do Casamento',
    venueSubtitle:
      'Facilidade de acesso e todo o encanto que este dia merece.',
    rsvpTitle: 'Confirme sua presença',
    rsvpSubtitle:
      'Para nos ajudar a preparar tudo com carinho, confirme sua presença até 10 de dezembro de 2026.',
    rsvpSuccessAttending:
      'Presença confirmada! Ficamos muito felizes em celebrar este momento com você. 💛',
    rsvpSuccessDeclined:
      'Recebemos sua resposta. Obrigado por nos avisar e por fazer parte da nossa história.',
    footerFinalMessage:
      'Esperamos você para celebrar conosco este momento inesquecível.',
    footerHeartNote: 'Feito com carinho para o nosso grande dia.',
  },

  contact: {
    // [PLACEHOLDER DA PRÉVIA] Telefone opcional de contato para tirar dúvidas
    phoneFormatted: '(69) 99999-9999',
    whatsappNumber: '5569999999999',
  },

  assets: {
    // Arquivos locais fornecidos em /public/assets/casamento-vaidinei-leila/
    heroBg: '/assets/casamento-vaidinei-leila/01-hero-capa-salao-elegante.jpg',
    editorialFloral: '/assets/casamento-vaidinei-leila/02-detalhe-mesa-floral.jpg',
    galleryPoolDeck: '/assets/casamento-vaidinei-leila/03-galeria-piscina-deck.jpg',
    galleryLounge: '/assets/casamento-vaidinei-leila/04-galeria-lounge-externo.jpg',
    galleryGourmet: '/assets/casamento-vaidinei-leila/05-galeria-espaco-gourmet.jpg',
    venueFacade: '/assets/casamento-vaidinei-leila/06-local-fachada-cellebration.jpg',
    galleryTables: '/assets/casamento-vaidinei-leila/07-galeria-salao-mesas.jpg',
    videoTour: '/assets/casamento-vaidinei-leila/08-video-tour-local.mp4',
  },
};
