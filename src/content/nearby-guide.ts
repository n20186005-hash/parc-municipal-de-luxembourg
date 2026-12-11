import type { Locale } from '@/config/site';
import notes from './nearby-guide-notes.json';
import media from './nearby-guide-media.json';

type Notes = { history: string; photo: string; route: string };
type Media = { coordinates: number[]; extraPhoto?: string; photoSource?: string; photoCredit?: string };

const notesBySlug: Record<string, Record<Locale, Notes>> = notes;
const mediaBySlug: Record<string, Media> = media;

const labels = {
  en: {
    about: 'About', history: 'History and features', photo: 'Photo viewpoint',
    arrival: 'First stop', finish: 'Continue to',
    faqPhoto: 'Where should I stop for a photograph?', faqRoute: 'What is a good first route through the site?',
    reviews: 'Visitor rating and reviews', imageSource: 'Luxembourg City Tourist Office',
  },
  fr: {
    about: 'À propos de', history: 'Histoire et particularités', photo: 'Point de vue photo',
    arrival: 'Premier arrêt', finish: 'Poursuivez vers',
    faqPhoto: 'Où s’arrêter pour prendre une photo ?', faqRoute: 'Quel itinéraire suivre pour une première visite ?',
    reviews: 'Note et avis des visiteurs', imageSource: 'Office du tourisme de la Ville de Luxembourg',
  },
  de: {
    about: 'Über', history: 'Geschichte und Besonderheiten', photo: 'Fotostandpunkt',
    arrival: 'Erster Halt', finish: 'Weiter geht es zu',
    faqPhoto: 'Wo lohnt sich ein Fotostopp?', faqRoute: 'Welcher Rundgang eignet sich beim ersten Besuch?',
    reviews: 'Bewertung und Gästestimmen', imageSource: 'Verkehrsamt der Stadt Luxemburg',
  },
};

export function getNearbyGuide(slug: string, locale: Locale) {
  const notes = notesBySlug[slug][locale];
  const media = mediaBySlug[slug];
  const copy = labels[locale];
  return {
    ...notes, ...media, copy,
    faq: [{ q: copy.faqRoute, a: notes.route }, { q: copy.faqPhoto, a: notes.photo }],
  };
}
