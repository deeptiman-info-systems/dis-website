import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { HeroConstants } from './hero-constants';
@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [MatButtonModule,
    MatIconModule,
  RouterLink],
  templateUrl: './hero.html',
  styleUrls: ['./hero.scss'],
})
export class Hero {
  sliderTexts = HeroConstants.HERO_SLIDER_TXT;

  sliderImages = [
  {
    url: 'assets/images/hero.png',
    title: 'IT Staffing Solutions',
    subtitle: 'Hire highly skilled software professionals'
  },
  {
    url: 'assets/images/it-consulting.jpg',
    title: 'IT Consulting Services',
    subtitle: 'Transform business with modern technology'
  },
  {
    url: 'assets/images/it-development.jpg',
    title: 'Software Development',
    subtitle: 'Build scalable enterprise applications'
  }
];

}
