export interface RSVPFormData {
  nome: string;
  whatsapp: string;
  email?: string;
  vaiComparecer: boolean | null;
  quantidadePessoas: number;
  acompanhantes: string[];
  observacoes?: string;
  consentimento: boolean;
}

export interface RSVPRecord {
  id?: string;
  nome: string;
  whatsapp: string;
  email?: string | null;
  vai_comparecer: boolean;
  quantidade_pessoas: number | null;
  acompanhantes: string[] | null;
  observacoes?: string | null;
  consentimento: boolean;
  created_at?: string;
}

export interface EventConfig {
  couple: {
    groom: string;
    bride: string;
    fullNameGroom: string;
    fullNameBride: string;
    namesDisplay: string;
    monogram: string;
  };
  dateTime: {
    targetIso: string;
    dateFormatted: string;
    dateShort: string;
    dateDots: string;
    timeFormatted: string;
    rsvpDeadline: string;
    rsvpDeadlineIso: string;
  };
  venue: {
    name: string;
    address: string;
    city: string;
    state: string;
    fullAddress: string;
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
  };
  messages: {
    heroPreTitle: string;
    heroSubtitle: string;
    coupleTitle: string;
    coupleMessage: string;
    videoTitle: string;
    videoSubtitle: string;
    galleryTitle: string;
    gallerySubtitle: string;
    venueTitle: string;
    venueSubtitle: string;
    rsvpTitle: string;
    rsvpSubtitle: string;
    rsvpSuccessAttending: string;
    rsvpSuccessDeclined: string;
    footerFinalMessage: string;
    footerHeartNote: string;
  };
  contact: {
    phoneFormatted?: string;
    whatsappNumber?: string;
  };
  assets: {
    heroBg: string;
    editorialFloral: string;
    galleryPoolDeck: string;
    galleryLounge: string;
    galleryGourmet: string;
    venueFacade: string;
    galleryTables: string;
    videoTour: string;
  };
}
