import type { Locale } from '@/config/site';
import entries from './nearby.json';
import managementData from './nearby-management.json';
import ratingData from './nearby-ratings.json';

export const nearbyRoot = '/nearby-attractions';
export const nearbyPath = (slug: string) => `${nearbyRoot}/${slug}`;

type Kind = 'museum' | 'church' | 'outdoor' | 'tour';
type Area = 'upper' | 'valley' | 'kirchberg' | 'gare';
type Localized = Record<Locale, string>;
type Place = {
  slug: string;
  names: Localized;
  description: Localized;
  kind: Kind;
  area: Area;
  address: string;
  source: string;
  photo: string;
  operator?: string;
  website?: string;
  details?: { hours: Localized; ticket: Localized; transport?: Localized };
};

export const nearbyPlaces = entries as Place[];

type Management = { name: string; role: Localized; url: string };
type Rating = { score: number; count: number; url: string };
const managementBySlug: Partial<Record<string, Management[]>> = managementData;
const ratingsBySlug: Partial<Record<string, Rating>> = ratingData.places;

export const visitCopy = {
  en: {
    directory: 'Individual places to visit', about: 'About this place', operator: 'Operator',
    facts: 'Visitor information', address: 'Address or entrance', access: 'Access',
    hours: 'Opening hours', tickets: 'Tickets', transport: 'Getting there',
    walk: 'Suggested route', stay: 'Where to stay',
    reviews: 'Visitor reviews', ratingChecked: 'Checked', reviewCount: 'reviews', responsibilities: 'Responsible organisations', maps: 'Open in Google Maps', source: 'Visitor information and photo source',
    faq: 'Frequently asked questions', other: 'More places nearby', city: 'Luxembourg City',
    visit: 'Use the entrance or viewpoint on the map below.', continue: 'Continue to',
    entryQuestion: 'What should I check before setting off?', travelQuestion: 'How do I get there?',
    mapQuestion: 'What address should I enter in Maps?', routeQuestion: 'What can I visit next?',
    stayQuestion: 'Where can I stay for this visit?',
    stayUpper: 'Stay in Ville-Haute to walk to the old town and the municipal park. The Gare district works well for a trip centred on the railway station.',
    stayEast: 'Stay near a Kirchberg tram stop for the cultural or European institutions, or choose the Gare district for direct train connections.',
    parkTeam: 'Ville de Luxembourg · municipal park maintenance',
    parkTravel: 'Take tram T1 to Hamilius or Stäreplaz / Étoile, then continue on foot to the park. For the pirate-ship playground, approach from Avenue Monterey.',
  },
  fr: {
    directory: 'Lieux à visiter en détail', about: 'À propos de ce lieu', operator: 'Gestion',
    facts: 'Informations pratiques', address: 'Adresse ou entrée', access: 'Accès',
    hours: 'Horaires', tickets: 'Billets', transport: 'Comment venir',
    walk: 'Itinéraire conseillé', stay: 'Où séjourner',
    reviews: 'Avis des visiteurs', ratingChecked: 'Vérifié le', reviewCount: 'avis', responsibilities: 'Organismes responsables', maps: 'Ouvrir dans Google Maps', source: 'Informations et source de la photo',
    faq: 'Questions fréquentes', other: 'Autres lieux à proximité', city: 'Ville de Luxembourg',
    visit: 'Suivez le plan ci-dessous jusqu’à l’entrée ou au point de vue.', continue: 'Poursuivez vers',
    entryQuestion: 'Que faut-il vérifier avant de partir ?', travelQuestion: 'Comment s’y rendre ?',
    mapQuestion: 'Quelle adresse saisir dans le GPS ?', routeQuestion: 'Que visiter ensuite ?',
    stayQuestion: 'Où loger pour cette visite ?',
    stayUpper: 'Logez en Ville-Haute pour rejoindre à pied la vieille ville et le parc municipal. Le quartier de la Gare est pratique si vous arrivez en train.',
    stayEast: 'Logez près d’un arrêt du tram au Kirchberg pour les institutions culturelles ou européennes, ou près de la Gare pour les correspondances ferroviaires.',
    parkTeam: 'Ville de Luxembourg · entretien du parc municipal',
    parkTravel: 'Prenez le tram T1 jusqu’à Hamilius ou Stäreplaz / Étoile, puis continuez à pied. Pour l’aire du bateau pirate, arrivez par l’avenue Monterey.',
  },
  de: {
    directory: 'Einzelne Ausflugsziele', about: 'Über diesen Ort', operator: 'Betreiber',
    facts: 'Besuchsinformationen', address: 'Adresse oder Eingang', access: 'Zugang',
    hours: 'Öffnungszeiten', tickets: 'Eintritt', transport: 'Anreise',
    walk: 'Empfohlener Rundgang', stay: 'Übernachten',
    reviews: 'Besucherbewertungen', ratingChecked: 'Geprüft am', reviewCount: 'Bewertungen', responsibilities: 'Zuständige Stellen', maps: 'In Google Maps öffnen', source: 'Besucherinformationen und Bildquelle',
    faq: 'Häufig gestellte Fragen', other: 'Weitere Ziele in der Nähe', city: 'Stadt Luxemburg',
    visit: 'Folgen Sie der Karte unten zum Eingang oder Aussichtspunkt.', continue: 'Weiter geht es zu',
    entryQuestion: 'Was sollte ich vor der Anreise prüfen?', travelQuestion: 'Wie komme ich dorthin?',
    mapQuestion: 'Welche Adresse gebe ich in die Karte ein?', routeQuestion: 'Was kann ich danach besuchen?',
    stayQuestion: 'Wo kann ich für diesen Besuch übernachten?',
    stayUpper: 'Übernachten Sie in der Oberstadt, um Altstadt und Stadtpark zu Fuß zu erreichen. Das Bahnhofsviertel eignet sich für die Anreise mit dem Zug.',
    stayEast: 'Übernachten Sie nahe einer Tramhaltestelle auf dem Kirchberg für Kultur und EU-Institutionen oder beim Bahnhof für direkte Zuganschlüsse.',
    parkTeam: 'Ville de Luxembourg · Pflege des Stadtparks',
    parkTravel: 'Nehmen Sie die Tram T1 bis Hamilius oder Stäreplaz / Étoile und gehen Sie zu Fuß zum Park. Zum Piratenschiff-Spielplatz kommen Sie über die Avenue Monterey.',
  },
};

const areas: Record<Area, Localized> = {
  upper: {
    en: 'From the municipal park, head into Ville-Haute on foot. Hamilius is a useful tram stop for the upper town.',
    fr: 'Depuis le parc municipal, gagnez la Ville-Haute à pied. L’arrêt de tram Hamilius dessert la ville haute.',
    de: 'Gehen Sie vom Stadtpark zu Fuß in die Oberstadt. Die Tramhaltestelle Hamilius ist ein günstiger Ausgangspunkt.',
  },
  valley: {
    en: 'The valley streets sit below Ville-Haute. For Grund use the public lift from Plateau du Saint-Esprit, and for Pfaffenthal use the panoramic lift from Parc Pescatore.',
    fr: 'Les rues de la vallée sont en contrebas de la Ville-Haute. Pour le Grund, prenez l’ascenseur du plateau du Saint-Esprit. Pour le Pfaffenthal, prenez celui du parc Pescatore.',
    de: 'Die Talstraßen liegen unter der Oberstadt. Zum Grund fährt der öffentliche Aufzug vom Heiliggeist-Plateau, nach Pfaffenthal der Panoramaaufzug vom Parc Pescatore.',
  },
  kirchberg: {
    en: 'Take tram T1 toward Kirchberg. Use Philharmonie–Mudam for the culture quarter or look up the stop closest to the address for the European institutions.',
    fr: 'Prenez le tram T1 vers le Kirchberg. Descendez à Philharmonie–Mudam pour le quartier culturel ou recherchez l’arrêt le plus proche de l’adresse pour les institutions européennes.',
    de: 'Fahren Sie mit der Tram T1 Richtung Kirchberg. Für das Kulturviertel steigen Sie an Philharmonie–Mudam aus. Für die EU-Institutionen suchen Sie die nächstgelegene Haltestelle zur Adresse.',
  },
  gare: {
    en: 'Take tram T1 toward Gare Centrale or walk along Avenue de la Liberté. Check the map for the approach from the station side.',
    fr: 'Prenez le tram T1 vers Gare Centrale ou suivez l’avenue de la Liberté à pied. Consultez le plan pour trouver l’accès côté gare.',
    de: 'Fahren Sie mit der Tram T1 Richtung Gare Centrale oder folgen Sie zu Fuß der Avenue de la Liberté. Prüfen Sie den Zugang von der Bahnhofsseite auf der Karte.',
  },
};

const conditions: Record<Kind, Record<Locale, [string, string, string]>> = {
  outdoor: {
    en: ['Public exterior or streetside viewpoint', 'Choose daylight for the exterior visit and check for temporary restrictions.', 'No ticket for the public exterior.'],
    fr: ['Extérieur public ou point de vue depuis la rue', 'Privilégiez le jour et consultez les restrictions temporaires.', 'Extérieur public sans billet.'],
    de: ['Öffentlicher Außenbereich oder Blick von der Straße', 'Besuchen Sie den Ort bei Tageslicht und prüfen Sie vorübergehende Sperrungen.', 'Für den öffentlichen Außenbereich ist keine Eintrittskarte nötig.'],
  },
  museum: {
    en: ['Cultural venue', 'Check the venue’s current hours and exhibition dates before travelling.', 'Check the event or exhibition listing for admission and reservations.'],
    fr: ['Lieu culturel', 'Vérifiez les horaires du lieu et les dates d’exposition avant le départ.', 'Consultez la fiche de l’exposition ou de l’événement pour les tarifs et les réservations.'],
    de: ['Kultureinrichtung', 'Prüfen Sie vor der Anreise die aktuellen Öffnungszeiten und Ausstellungsdaten.', 'Eintritt und Reservierungen stehen beim jeweiligen Programm oder der Ausstellung.'],
  },
  church: {
    en: ['Active place of worship', 'Check the parish schedule and plan a quiet visit outside services.', 'Check the parish or visitor listing for any special tour arrangements.'],
    fr: ['Lieu de culte en activité', 'Consultez les horaires de la paroisse et prévoyez une visite discrète en dehors des offices.', 'Consultez les informations de la paroisse ou de l’office de tourisme pour les visites organisées.'],
    de: ['Aktive Kirche', 'Prüfen Sie den Pfarrkalender und planen Sie einen ruhigen Besuch außerhalb der Gottesdienste.', 'Informieren Sie sich bei der Pfarrei oder der Touristeninformation über Sonderführungen.'],
  },
  tour: {
    en: ['Public exterior and scheduled visits', 'Check the official programme for tours or events and use the published entry time.', 'Booking and admission depend on the tour or event. The street view is free.'],
    fr: ['Extérieur public et visites programmées', 'Consultez le calendrier officiel des visites ou spectacles et respectez l’heure d’entrée.', 'Tarifs et réservations dépendent de la visite ou du spectacle. La vue depuis la rue est gratuite.'],
    de: ['Öffentlicher Außenblick und Besuche nach Programm', 'Prüfen Sie den offiziellen Veranstaltungskalender und beachten Sie die Einlasszeit.', 'Buchung und Eintritt richten sich nach Führung oder Veranstaltung. Der Blick von der Straße ist kostenlos.'],
  },
};

export function googlePlace(query: string) {
  const search = encodeURIComponent(query);
  return {
    link: `https://www.google.com/maps/search/?api=1&query=${search}`,
    embed: `https://maps.google.com/maps?q=${search}&output=embed`,
  };
}

const onward: Record<string, string> = {
  'villa-vauban': 'champ-du-glacis',
  'adolphe-bridge': 'place-de-la-constitution',
  'casino-luxembourg': 'adolphe-bridge',
  'notre-dame-cathedral': 'place-de-clairefontaine',
  'central-railway-station': 'place-de-paris',
  'cercle-cite-city-palace': 'place-darmes',
  'champ-du-glacis': 'villa-vauban',
  'chemin-de-la-corniche': 'st-michaels-church',
  'europa-experience-luxembourg': 'national-library',
  'court-of-justice': 'europa-experience-luxembourg',
  'fish-market': 'nationalmusee',
  'grand-ducal-palace': 'place-guillaume-ii',
  'grand-duchess-charlotte-bridge': 'philharmonie-luxembourg',
  'holy-ghost-citadel': 'letzebuerg-city-museum',
  'letzebuerg-city-museum': 'chemin-de-la-corniche',
  viaduct: 'place-de-paris',
  mudam: 'musee-drai-eechelen',
  muerbelsmillen: 'pfaffenthal-elevator',
  'musee-drai-eechelen': 'mudam',
  'national-library': 'europa-experience-luxembourg',
  nationalmusee: 'st-michaels-church',
  naturmusee: 'neimenster',
  neimenster: 'naturmusee',
  'pfaffenthal-elevator': 'muerbelsmillen',
  'philharmonie-luxembourg': 'mudam',
  'place-darmes': 'cercle-cite-city-palace',
  'place-de-clairefontaine': 'notre-dame-cathedral',
  'place-de-la-constitution': 'adolphe-bridge',
  'place-de-paris': 'central-railway-station',
  'rham-plateau': 'neimenster',
  'st-michaels-church': 'fish-market',
  'place-guillaume-ii': 'grand-ducal-palace',
};

export function nearbyVisit(place: Place, locale: Locale) {
  const [access, standardHours, standardTicket] = conditions[place.kind][locale];
  const hours = place.details?.hours[locale] ?? standardHours;
  const ticket = place.details?.ticket[locale] ?? standardTicket;
  const copy = visitCopy[locale];
  const transport = place.details?.transport?.[locale] ?? areas[place.area][locale];
  const stay = place.area === 'kirchberg' ? copy.stayEast : copy.stayUpper;
  const nextStop = nearbyPlaces.find((candidate) => candidate.slug === onward[place.slug]);
  const otherPlaces = nearbyPlaces.filter((candidate) => candidate.area === place.area && candidate.slug !== place.slug && candidate !== nextStop);
  const related = nextStop ? [nextStop, ...otherPlaces.slice(0, 2)] : otherPlaces.slice(0, 3);
  const next = related[0].names[locale];
  const address = `${place.address}, ${copy.city}`;
  const rating = ratingsBySlug[place.slug];
  const map = googlePlace(`${place.names.fr} ${place.address}, Luxembourg`);


  return {
    access, hours, ticket, transport, stay, related, address, next, map,
    management: managementBySlug[place.slug],
    reviewsUrl: rating?.url ?? map.link,
    rating: rating ? {
      score: new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(rating.score),
      count: new Intl.NumberFormat(locale).format(rating.count),
      date: new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(ratingData.checkedOn)),
      dateIso: ratingData.checkedOn,
    } : undefined,
    faq: [
      { q: copy.entryQuestion, a: `${hours} ${ticket}` },
      { q: copy.travelQuestion, a: transport },
      { q: copy.mapQuestion, a: `${place.names.fr}, ${address}` },
      { q: copy.routeQuestion, a: `${copy.continue} ${next}.` },
      { q: copy.stayQuestion, a: stay },
    ],
  };
}
