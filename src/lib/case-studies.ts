import { getCollection, type CollectionEntry } from 'astro:content';
import { localizedUrl, useTranslations, type Locale } from '@/i18n/utils';
import { caseStudySlug } from './case-study-slug';

/** Folders shown on the Home page, in this order */
const featured = ['01-ItalyCasa', '03-nexia', '04-turismo-roma'];

export type CaseStudy = CollectionEntry<'caseStudies'> & {
  data: { title: string; subtitle: string; summary: string };
};

export async function getCaseStudies(): Promise<CaseStudy[]> {
  const entries = await getCollection('caseStudies');
  return entries
    .filter((entry): entry is CaseStudy => Boolean(entry.data.title))
    .sort((a, b) => a.id.localeCompare(b.id));
}

export async function getFeaturedCaseStudies(): Promise<CaseStudy[]> {
  const studies = await getCaseStudies();
  return featured.flatMap((id) => studies.filter((study) => study.id === id));
}

export { caseStudySlug };

function getYear(date: CaseStudy['data']['date']): string {
  if (date instanceof Date) return String(date.getUTCFullYear());
  return date ? String(date).slice(0, 4) : '';
}

/** The values every case study view needs */
export function describeCaseStudy(study: CaseStudy, locale: Locale) {
  const { caseStudies } = useTranslations(locale);
  const { data } = study;
  return {
    title: data.title,
    subtitle: data.subtitle,
    summary: data.summary,
    year: getYear(data.date),
    badge: data.tags.includes('client-work') ? caseStudies.badge.client : caseStudies.badge.concept,
    tags: data.tags
      // Already said by the badge
      .filter((tag) => tag !== 'client-work' && tag !== 'concept-project')
      .map((tag) => tag.replaceAll('-', ' ')),
    href: localizedUrl(locale, `case-studies/${caseStudySlug(study.id)}`),
  };
}
