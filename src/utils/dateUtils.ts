// Ay isimleri için sabitler
const MONTHS = {
  tr: [
    'Ocak',
    'Şubat',
    'Mart',
    'Nisan',
    'Mayıs',
    'Haziran',
    'Temmuz',
    'Ağustos',
    'Eylül',
    'Ekim',
    'Kasım',
    'Aralık',
  ] as const,
  en: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ] as const,
};

// Tip tanımlamaları
export type DateInput = Date | string | undefined | null;
type Locale = keyof typeof MONTHS;

/**
 * Tarih girişini Date nesnesine çevirir
 */
const normalizeDate = (date: DateInput): Date => {
  if (!date) return new Date();
  return date instanceof Date ? date : new Date(date);
};

/**
 * İki tarih arasındaki süreyi hesaplar
 */
const calculateMonthsBetween = (startDate: Date, endDate: Date): number => {
  const start = new Date(startDate);
  const end = new Date(endDate);

  // Yıl ve ay farkını hesapla
  const yearDiff = end.getFullYear() - start.getFullYear();
  const monthDiff = end.getMonth() - start.getMonth();

  // Toplam ay farkını hesapla
  let totalMonths = yearDiff * 12 + monthDiff;

  // Başlangıç ve bitiş ayını dahil et
  totalMonths += 1;

  return totalMonths;
};

/**
 * Ay sayısını yıl ve ay olarak formatlar
 */
export const formatDuration = (totalMonths: number, locale: Locale = 'tr'): string => {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts = [];
  if (years > 0)
    parts.push(
      `${years} ${locale === 'tr' ? 'yıl' : 'year'}${years > 1 && locale === 'en' ? 's' : ''}`
    );
  if (months > 0)
    parts.push(
      `${months} ${locale === 'tr' ? 'ay' : 'month'}${months > 1 && locale === 'en' ? 's' : ''}`
    );

  return parts.join(' ');
};

/**
 * İki tarih arasındaki süreyi hesaplar ve formatlar
 */
export const calculateDuration = (
  startDate: DateInput,
  endDate: DateInput,
  locale: Locale = 'tr'
): string => {
  const start = normalizeDate(startDate);
  const end = normalizeDate(endDate);

  const months = calculateMonthsBetween(start, end);
  return formatDuration(months, locale);
};

/**
 * Tarihi belirtilen dilde formatlar
 */
export const formatDate = (date: DateInput, locale: Locale = 'tr'): string => {
  if (!date) return '';
  const normalizedDate = normalizeDate(date);
  return `${MONTHS[locale][normalizedDate.getMonth()]} ${normalizedDate.getFullYear()}`;
};

/**
 * Toplam deneyim süresini hesaplar
 */
export const calculateTotalExperience = (
  experiences: Array<{
    startDate: DateInput;
    endDate?: DateInput | null;
  }>,
  locale: Locale = 'tr'
): string => {
  return formatDuration(calculateTotalMonths(experiences), locale);
};

/**
 * Toplam deneyim süresini ay cinsinden hesaplar
 */
export const calculateTotalMonths = (
  experiences: Array<{
    startDate: DateInput;
    endDate?: DateInput | null;
  }>
): number => {
  const workedMonths = new Set<number>();

  experiences.forEach(exp => {
    const start = normalizeDate(exp.startDate);
    const end = exp.endDate ? normalizeDate(exp.endDate) : new Date();
    const firstMonth = start.getFullYear() * 12 + start.getMonth();
    const lastMonth = end.getFullYear() * 12 + end.getMonth();

    for (let month = firstMonth; month <= lastMonth; month++) {
      workedMonths.add(month);
    }
  });

  return workedMonths.size;
};
