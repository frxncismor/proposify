import { NgOptimizedImage } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, Component } from '@angular/core';
import { LandingHeader } from '@components/landing/header/header';
import { TranslatePipe } from '@shared/pipes/translate.pipe';

@Component({
  selector: 'app-landing',
  imports: [NgOptimizedImage, LandingHeader, TranslatePipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class Landing {}
