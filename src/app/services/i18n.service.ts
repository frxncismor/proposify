import { Injectable, signal, computed } from '@angular/core';
import type { Translation, I18nConfig } from '@shared/interfaces/i18n';

@Injectable({
  providedIn: 'root',
})
export class I18nService {
  private readonly translations = new Map<string, Translation>();
  private readonly currentLocale = signal<string>('es');
  private readonly config: I18nConfig = {
    defaultLocale: 'es',
    availableLocales: ['es', 'en'],
    fallbackLocale: 'es',
  };

  readonly locale = computed(() => this.currentLocale());

  constructor() {
    // Cargar traducciones de forma asíncrona
    this.loadTranslations().catch((error) => {
      console.error('Error al cargar traducciones:', error);
    });
  }

  /**
   * Carga las traducciones desde archivos JSON
   */
  private async loadTranslations(): Promise<void> {
    for (const locale of this.config.availableLocales) {
      try {
        const translation = await import(`../../assets/i18n/${locale}.json`);
        this.translations.set(locale, translation.default);
      } catch (error) {
        console.warn(`No se pudo cargar las traducciones para ${locale}:`, error);
      }
    }
  }

  /**
   * Establece el locale actual
   */
  setLocale(locale: string): void {
    if (this.config.availableLocales.includes(locale)) {
      this.currentLocale.set(locale);
      // Guardar preferencia en localStorage
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('locale', locale);
      }
    } else {
      console.warn(`Locale ${locale} no está disponible`);
    }
  }

  /**
   * Obtiene el locale actual
   */
  getLocale(): string {
    return this.currentLocale();
  }

  /**
   * Obtiene una traducción por clave
   * @param key - Clave de traducción (puede ser anidada con puntos, ej: "common.save")
   * @param params - Parámetros opcionales para interpolación
   */
  translate(key: string, params?: Record<string, string | number>): string {
    const locale = this.currentLocale();
    const translation = this.getTranslation(key, locale);

    if (!translation) {
      console.warn(`Traducción no encontrada para la clave: ${key} en locale: ${locale}`);
      return key;
    }

    return this.interpolate(translation, params);
  }

  /**
   * Obtiene una traducción desde el objeto de traducciones
   */
  private getTranslation(key: string, locale: string): string | null {
    const translation = this.translations.get(locale);
    if (!translation) {
      return null;
    }

    const keys = key.split('.');
    let value: Translation | string | undefined = translation;

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return null;
      }
    }

    return typeof value === 'string' ? value : null;
  }

  /**
   * Interpola parámetros en una cadena de traducción
   */
  private interpolate(text: string, params?: Record<string, string | number>): string {
    if (params) {
      return text.replaceAll(/\{\{(\w+)\}\}/g, (match, key) => {
        return params[key] !== undefined ? String(params[key]) : match;
      });
    }

    return text;
  }

  /**
   * Inicializa el locale desde localStorage o usa el predeterminado
   */
  initializeLocale(): void {
    if (typeof localStorage !== 'undefined') {
      const savedLocale = localStorage.getItem('locale');
      if (savedLocale && this.config.availableLocales.includes(savedLocale)) {
        this.setLocale(savedLocale);
        return;
      }
    }

    // Detectar locale del navegador
    if (typeof navigator !== 'undefined') {
      const browserLocale = navigator.language.split('-')[0];
      if (this.config.availableLocales.includes(browserLocale)) {
        this.setLocale(browserLocale);
        return;
      }
    }

    this.setLocale(this.config.defaultLocale);
  }
}
