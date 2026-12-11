import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { LOCALES, localeUrl, localPath, type Locale } from '@/config/site';
import { getNearbyPractical } from '@/content/nearby-practical';
import { getNearbyGuide } from '@/content/nearby-guide';
import { nearbyPath, nearbyPlaces, nearbyRoot, nearbyVisit, visitCopy } from '@/content/nearby';
import { buildAlternates, buildBreadcrumbJsonLd, buildFaqJsonLd, jsonLdScript } from '@/lib/seo';

type Props = { params: Promise<{ locale: string; place: string }> };

export function generateStaticParams() {
  return nearbyPlaces.map(({ slug }) => ({ place: slug }));
}

async function resolveVisit({ params }: Props) {
  const { locale: language, place: slug } = await params;
  const place = nearbyPlaces.find((entry) => entry.slug === slug);
  const locale = language as Locale;
  if (!place || !LOCALES.includes(locale)) notFound();

  const path = nearbyPath(slug);
  const copy = visitCopy[locale];
  return { locale, place, path, copy, url: localeUrl(locale, path), name: place.names[locale] };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { locale, place, path, url, name, copy } = await resolveVisit(props);
  const title = `${name} | ${copy.city}`;
  const description = place.description[locale].split(/(?<=\.) /)[0];
  return {
    title, description, alternates: buildAlternates(locale, path),
    openGraph: { title, description, url, type: 'article', images: [{ url: place.photo, alt: name }] },
    twitter: { card: 'summary_large_image', title, description, images: [place.photo] },
  };
}

export default async function NearbyPlacePage(props: Props) {
  const { locale, place, url, name, copy } = await resolveVisit(props);
  setRequestLocale(locale);
  const visit = nearbyVisit(place, locale);
  const guide = getNearbyGuide(place.slug, locale);
  const practical = getNearbyPractical(place.slug, locale);
  const hours = practical.hours ?? visit.hours;
  const tickets = practical.tickets ?? visit.ticket;
  const [latitude, longitude] = guide.coordinates;
  const mapEmbed = `https://maps.google.com/maps?q=${latitude},${longitude}&output=embed`;
  const faq = [
    practical.siteFaq,
    practical.durationFaq,
    ...guide.faq,
    { q: copy.entryQuestion, a: `${hours} ${tickets}` },
    ...visit.faq.filter(({ q }) => q !== copy.entryQuestion && q !== copy.stayQuestion && q !== copy.routeQuestion),
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${url}#place`,
    name, url, description: place.description[locale], image: guide.extraPhoto ? [place.photo, guide.extraPhoto] : [place.photo], hasMap: visit.map.link,
    geo: { '@type': 'GeoCoordinates', latitude, longitude },
    address: { '@type': 'PostalAddress', streetAddress: place.address, addressLocality: 'Luxembourg', addressCountry: 'LU' },
    sameAs: [place.source],
  };
  const breadcrumbs = buildBreadcrumbJsonLd(locale, [
    { name: 'Parc municipal de Luxembourg', url: localeUrl(locale) },
    { name: copy.directory, url: localeUrl(locale, nearbyRoot) },
    { name, url },
  ]);
  const data = [schema, breadcrumbs, buildFaqJsonLd(faq, locale, url)];
  const heading = 'font-display text-2xl sm:text-3xl font-semibold mb-3';
  const link = 'font-medium underline underline-offset-4';
  const venue = place.website ?? place.source;
  const visitorSource = practical.source ?? venue;
  const facts = [
    [copy.address, visit.address], [copy.access, visit.access], [practical.copy.duration, practical.duration],
    [copy.hours, hours], [copy.tickets, tickets],
  ];

  return (
    <>
      {data.map((item) => <script key={item['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(item) }} />)}
      <Header />
      <main style={{ color: 'var(--text-primary)' }}>
        <header className="pt-28 pb-8 px-4 sm:px-6" style={{ background: 'var(--bg-secondary)' }}>
          <div className="max-w-3xl mx-auto">
            <nav className="text-sm mb-4">
              <a className={link} href={localPath(locale, nearbyRoot)}>{copy.directory}</a>
            </nav>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-3">{name}</h1>
            <p className="text-lg mb-3" style={{ color: 'var(--text-secondary)' }}>{visit.access} · {copy.city} · {practical.duration}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mb-6 text-sm" style={{ color: 'var(--accent)' }}>
              <a className={link} href={visit.map.link}>{copy.maps}</a>
              <a className={link} href="#hours">{copy.hours}</a>
              <a className={link} href={visit.reviewsUrl}>{copy.reviews}</a>
            </div>
            <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>{hours}</p>
            {visit.rating && (
              <p className="mb-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <a className={link} href={visit.reviewsUrl}>
                  {visit.rating.score}/5 · {visit.rating.count} {copy.reviewCount} · Google Maps
                </a>
                {' · '}{copy.ratingChecked} <time dateTime={visit.rating.dateIso}>{visit.rating.date}</time>
              </p>
            )}
            <figure>
              <img src={place.photo} alt={name} className="w-full rounded-xl aspect-[16/9] object-cover" />
              <figcaption className="mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                {name} · <a href={place.source} className={link}>{guide.copy.imageSource}</a>
              </figcaption>
            </figure>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-9 leading-relaxed">
          <section aria-labelledby="about-place" className="p-5 sm:p-7 rounded-xl" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
            <h2 id="about-place" className={heading}>{guide.copy.about} {name}</h2>
            {place.operator && <p><strong>{copy.operator}</strong> · <a href={venue} className={link}>{place.operator}</a></p>}
            {visit.management && (
              <div className="mt-2">
                <h3 className="font-semibold">{copy.responsibilities}</h3>
                <ul className="mt-1 space-y-1">
                  {visit.management.map(({ name, role, url }) => (
                    <li key={url}><a href={url} className={link}>{name}</a> · {role[locale]}</li>
                  ))}
                </ul>
              </div>
            )}
            <p className="mt-2 text-sm"><a className={link} href={place.source}>{guide.copy.imageSource}</a></p>
          </section>
          <section>
            <h2 className={heading}>{practical.copy.plan}</h2>
            <p>{place.description[locale]}</p>
            {practical.extraTime && <p className="mt-2">{practical.extraTime}</p>}
          </section>
          <section>
            <h2 className={heading}>{copy.facts}</h2>
            <table className="w-full table-fixed overflow-hidden rounded-xl text-left" style={{ background: 'var(--bg-tertiary)' }}>
              <tbody>
                {facts.map(([label, detail]) => (
                  <tr key={label} className="border-b last:border-b-0" style={{ borderColor: 'var(--border-color)' }}>
                    <th scope="row" className="w-2/5 px-4 py-3 align-top font-semibold sm:w-1/3">{label}</th>
                    <td className="px-4 py-3 align-top" style={{ color: 'var(--text-secondary)' }}>{detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <section id="hours" className="scroll-mt-24">
            <h2 className={heading}>{practical.copy.information}</h2>
            <h3 className="font-semibold">{copy.hours}</h3>
            <p className="mb-3">{hours}</p>
            <h3 className="font-semibold">{copy.tickets}</h3>
            <p>{tickets}</p>
            <p className="mt-3"><a className={link} href={visitorSource}>{practical.copy.official}</a></p>
          </section>
          <section>
            <h2 className={heading}>{copy.transport}</h2>
            <p>{visit.transport}</p>
          </section>
          <section>
            <h2 className={heading}>{guide.copy.history}</h2>
            <p>{guide.history}</p>
          </section>
          <section>
            <h2 className={heading}>{copy.walk}</h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong>{guide.copy.arrival}</strong> · {visit.address}.</li>
              <li>{guide.route}</li>
              <li>{guide.copy.finish} <a className={link} href={localPath(locale, nearbyPath(visit.related[0].slug))}>{visit.next}</a>.</li>
            </ol>
          </section>
          <section>
            <h2 className={heading}>{practical.copy.tips}</h2>
            <p>{practical.siteFaq.a}</p>
          </section>
          <section>
            <h2 className={heading}>{guide.copy.photo}</h2>
            <p>{guide.photo}</p>
            {guide.extraPhoto && (
              <figure className="mt-4">
                <img src={guide.extraPhoto} alt={name} loading="lazy" className="w-full max-h-96 rounded-xl object-cover" />
                <figcaption className="mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                  {name} · <a href={guide.photoSource ?? place.source} className={link}>{guide.photoCredit ?? guide.copy.imageSource}</a>
                </figcaption>
              </figure>
            )}
          </section>
          <section>
            <h2 className={heading}>{copy.stay}</h2>
            <p>{visit.stay}</p>
          </section>
          <section>
            <h2 className={heading}>{copy.faq}</h2>
            <div className="space-y-3">
              {faq.map(({ q, a }) => (
                <details key={q} className="rounded-xl p-4" style={{ background: 'var(--bg-tertiary)' }}>
                  <summary className="cursor-pointer font-medium">{q}</summary>
                  <p className="mt-2">{a}</p>
                </details>
              ))}
            </div>
          </section>
          <section>
            <h2 className={heading}>{guide.copy.reviews}</h2>
            {visit.rating && (
              <p className="mb-2">{visit.rating.score}/5 · {visit.rating.count} {copy.reviewCount} · {copy.ratingChecked} <time dateTime={visit.rating.dateIso}>{visit.rating.date}</time></p>
            )}
            <p><a className={link} href={visit.reviewsUrl}>{copy.reviews} · Google Maps</a></p>
          </section>
          <section>
            <h2 className={heading}>{copy.transport} · {copy.maps}</h2>
            <iframe src={mapEmbed} title={`${name} · ${copy.maps}`} className="w-full h-72 rounded-xl border-0" loading="lazy" allowFullScreen />
            <p className="mt-3">{visit.address} · <a className={link} href={visit.map.link}>{copy.maps}</a> · <a className={link} href={visit.reviewsUrl}>{copy.reviews}</a></p>
          </section>
          <section>
            <h2 className={heading}>{practical.copy.more}</h2>
            <ul className="flex flex-wrap gap-4">
              {visit.related.map((entry) => <li key={entry.slug}><a className={link} href={localPath(locale, nearbyPath(entry.slug))}>{entry.names[locale]}</a></li>)}
              <li><a className={link} href={localPath(locale, nearbyRoot)}>{copy.directory}</a></li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
