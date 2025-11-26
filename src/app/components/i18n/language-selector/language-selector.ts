import { Component, inject } from '@angular/core';
import { I18nService } from '@services/i18n.service';

@Component({
  selector: 'app-language-selector',
  standalone: true,
  template: `
    <select
      [value]="i18n.getLocale()"
      (change)="onLanguageChange($event)"
      class="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
    >
      <option value="es">Español</option>
      <option value="en">English</option>
    </select>
  `,
})
export class LanguageSelector {
  i18n = inject(I18nService);

  onLanguageChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.i18n.setLocale(target.value);
  }
}

