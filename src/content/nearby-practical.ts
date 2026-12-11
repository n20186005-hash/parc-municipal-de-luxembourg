import type { Locale } from '@/config/site';
import data from './nearby-practical.json';

type Localized = Record<Locale, string>;
type Entry = {
  minutes: string;
  faq: Record<Locale, { q: string; a: string }>;
  schedule?: { source: string; hours: Localized; tickets: Localized };
};

const entries: Record<string, Entry> = data;

const labels = {
  en: {
    plan: 'Plan your visit', duration: 'Suggested time on site', minutes: 'min', tips: 'Before you go',
    more: 'More nearby guides', information: 'Opening hours and admission',
    official: 'Official visitor information', accessQuestion: 'How much time should I allow?',
    accessAnswer: 'Allow about', hearingNote: 'Allow extra time for a hearing or an organised visit.',
    palaceNote: 'Allow 75 minutes for an interior tour.',
  },
  fr: {
    plan: 'Organiser la visite', duration: 'Durée conseillée sur place', minutes: 'min', tips: 'Avant de partir',
    more: 'Autres guides à proximité', information: 'Horaires et tarifs',
    official: 'Informations officielles', accessQuestion: 'Combien de temps prévoir sur place ?',
    accessAnswer: 'Prévoyez environ', hearingNote: 'Prévoyez plus de temps pour une audience ou une visite organisée.',
    palaceNote: 'Prévoyez 75 minutes pour la visite intérieure.',
  },
  de: {
    plan: 'Besuch planen', duration: 'Empfohlene Aufenthaltsdauer', minutes: 'Min.', tips: 'Vor dem Besuch',
    more: 'Weitere Reiseführer in der Nähe', information: 'Öffnungszeiten und Eintritt',
    official: 'Offizielle Besuchsinformationen', accessQuestion: 'Wie viel Zeit sollte ich einplanen?',
    accessAnswer: 'Planen Sie etwa', hearingNote: 'Planen Sie für eine Verhandlung oder Führung zusätzliche Zeit ein.',
    palaceNote: 'Für eine Innenführung sind 75 Minuten einzuplanen.',
  },
};

export function getNearbyPractical(slug: string, locale: Locale) {
  const entry = entries[slug];
  const copy = labels[locale];
  const duration = `${entry.minutes} ${copy.minutes}`;
  const extraTime = slug === 'court-of-justice' ? copy.hearingNote : slug === 'grand-ducal-palace' ? copy.palaceNote : undefined;
  return {
    copy, duration, extraTime,
    hours: entry.schedule?.hours[locale],
    tickets: entry.schedule?.tickets[locale],
    source: entry.schedule?.source,
    siteFaq: entry.faq[locale],
    durationFaq: { q: copy.accessQuestion, a: [`${copy.accessAnswer} ${duration.replace(/\.$/, '')}.`, extraTime].filter(Boolean).join(' ') },
  };
}
