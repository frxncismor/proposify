import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppConfig } from '@services/app-config';
import { I18nService } from '@services/i18n.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  appConfig = inject(AppConfig);
  i18n = inject(I18nService);

  ngOnInit(): void {
    this.i18n.initializeLocale();
  }
}
