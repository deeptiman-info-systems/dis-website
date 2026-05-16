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

}
