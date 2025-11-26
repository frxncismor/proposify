import { Injectable, signal } from '@angular/core';
import type { AppConfig as AppConfigInterface } from '@shared/interfaces/app-config';

@Injectable({
  providedIn: 'root',
})
export class AppConfig {
  appConfig = signal<AppConfigInterface>({} as AppConfigInterface);

  constructor() {
    this.appConfig.set({
      name: 'Proposify',
      logo: 'https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600',
      menuOptions: [
        { label: 'Features', path: '#features', active: true },
        { label: 'Pricing', path: '#pricing', active: true },
        { label: 'Docs', path: '/docs', active: true },
      ],
    });
  }

  setConfig = this.appConfig.bind(this);
  getConfig = this.appConfig.bind(this);
}
