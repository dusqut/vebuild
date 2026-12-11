export type Locale = 'en' | 'ar';

export interface LocaleMeta {
  code: Locale;
  label: string;
  nativeLabel: string;
  dir: 'ltr' | 'rtl';
  hrefLang: string;
  enabled: boolean;
}

/**
 * Multi-language configuration.
 * English (LTR) is active initially; Arabic (RTL) is structurally supported
 * across layout direction, typography tokens, and logical CSS spacing so it
 * can be enabled without redesigning the application.
 */
export const LOCALES: Record<Locale, LocaleMeta> = {
  en: {
    code: 'en',
    label: 'English',
    nativeLabel: 'English',
    dir: 'ltr',
    hrefLang: 'en-OM',
    enabled: true,
  },
  ar: {
    code: 'ar',
    label: 'Arabic',
    nativeLabel: 'العربية',
    dir: 'rtl',
    hrefLang: 'ar-OM',
    enabled: false,
  },
};

export const DEFAULT_LOCALE: Locale = 'en';

export function getLocaleMeta(locale: Locale = DEFAULT_LOCALE): LocaleMeta {
  return LOCALES[locale] ?? LOCALES[DEFAULT_LOCALE];
}
