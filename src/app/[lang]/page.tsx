/**
 * Next.js Ana Sayfa Bileşeni
 *
 * Bu dosya, portfolyo web sitesinin ana sayfa içeriğini ve meta verilerini yönetir.
 * Çoklu dil desteği, SEO optimizasyonları ve dinamik içerik yönetimi burada yapılır.
 *
 * @module Page
 */

import { calculateTotalExperience } from '@/utils/dateUtils';
import { fetchBlogPosts } from '@/utils/fetchBlogPosts';
import type { Hero } from '@/types';
import config from '@/config/config.json';
import resumeData from '@/config/resume.json';
import PageContent from './PageContent';
import { Metadata } from 'next';
import { getCvFiles } from '@/utils/getCvFiles';

type Lang = 'tr' | 'en';

export const revalidate = 86400;

export const dynamicParams = false;

const getPageData = (lang: Lang) => {
  const totalExperience = calculateTotalExperience(resumeData.experiences, lang);
  const experienceLabel = lang === 'tr' ? 'deneyim' : 'experience';

  return {
    totalExperience,
    title: `${resumeData.hero.name} - ${resumeData.hero.titles[lang][0]}`,
    description: `${resumeData.hero.titles[lang].join(' | ')} | ${totalExperience} ${experienceLabel}`,
  };
};

/**
 * Next.js tarafından build zamanında çağrılır
 * Desteklenen tüm diller için statik sayfalar oluşturur
 *
 * @returns {Promise<Array<{lang: "tr" | "en"}>>} Desteklenen diller için route parametreleri
 */
export async function generateStaticParams() {
  return [{ lang: 'tr' }, { lang: 'en' }];
}

/**
 * Sayfa meta verilerini dinamik olarak oluşturur
 * SEO optimizasyonları, Open Graph ve Twitter Cards için gerekli meta verileri sağlar
 *
 * @param {Object} props - Fonksiyon parametreleri
 * @param {Object} props.params - Route parametreleri
 * @param {("tr"|"en")} props.params.lang - Aktif dil kodu
 * @returns {Promise<Metadata>} Next.js metadata objesi
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Lang }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const pageData = getPageData(lang);

  // Ortama göre base URL belirle
  const baseUrl =
    process.env.NODE_ENV === 'production' ? config.domain.production : config.domain.development;

  // Tüm dillerdeki title'ları keywords olarak kullan ve duplicate'leri kaldır
  const keywords = Array.from(
    new Set([...resumeData.hero.titles.tr, ...resumeData.hero.titles.en, resumeData.hero.name])
  );

  return {
    title: pageData.title,
    description: pageData.description,
    keywords,
    authors: [{ name: resumeData.hero.name }],
    metadataBase: new URL(baseUrl),
    openGraph: {
      title: pageData.title,
      description: pageData.description,
      url: `/${lang}`,
      images: [
        {
          url: resumeData.hero.avatar,
          width: 300,
          height: 300,
          alt: resumeData.hero.name,
        },
      ],
      locale: lang,
      type: 'profile',
    },
    twitter: {
      card: 'summary',
      title: pageData.title,
      description: pageData.description,
      images: [resumeData.hero.avatar],
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: `/${lang}`,
      languages: {
        tr: '/tr',
        en: '/en',
      },
    },
  };
}

/**
 * Ana Sayfa Server Component'i
 *
 * Blog yazılarını çeker, dil bazlı içeriği hazırlar ve
 * PageContent bileşenine gerekli props'ları ileterek render eder.
 *
 * @param {Object} props - Bileşen props'ları
 * @param {Object} props.params - Route parametreleri
 * @param {("tr"|"en")} props.params.lang - Aktif dil kodu
 * @returns {Promise<JSX.Element>} Render edilecek sayfa içeriği
 * @see {@link PageContent} Asıl içeriği render eden client component
 */
export default async function Page({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;

  const blogPosts = await fetchBlogPosts();
  const hero: Hero = resumeData.hero;
  const cvFiles = await getCvFiles();

  return (
    <PageContent
      lang={lang}
      blogPosts={blogPosts}
      totalExperience={getPageData(lang).totalExperience}
      hero={hero}
      cvFiles={cvFiles}
    />
  );
}
