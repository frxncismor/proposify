export interface Translation {
  [key: string]: string | Translation;
}

export interface I18nConfig {
  defaultLocale: string;
  availableLocales: string[];
  fallbackLocale?: string;
}
