import { CUSTOM_ELEMENTS_SCHEMA, Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppConfig } from '@services/app-config';
import { MenuOption } from '@shared/interfaces/app-config';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-landing-header',
  imports: [RouterLink, NgOptimizedImage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class LandingHeader implements OnInit {
  companyName = signal<string>('');
  menuOptions = signal<MenuOption[]>([]);
  appConfig = inject(AppConfig);

  ngOnInit() {
    this.companyName.set(this.appConfig.getConfig()?.name ?? '');
    this.menuOptions.set(this.appConfig.getConfig()?.menuOptions ?? []);
  }
}
