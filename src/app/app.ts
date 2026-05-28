import {
  Component,
  Inject,
  PLATFORM_ID,
  signal
} from '@angular/core';

import {
  NavigationEnd,
  Router,
  RouterModule,
  RouterOutlet
} from '@angular/router';

import { isPlatformBrowser } from '@angular/common';
import { filter } from 'rxjs';

import { Header } from './components/common/header/header';
import { Footer } from './components/common/footer/footer';
import { AppAlertComponent } from './shared/components/alert/alert';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Header,
    Footer,
    RouterModule,
    AppAlertComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {

  protected readonly title = signal('DIS');

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {

        if (isPlatformBrowser(this.platformId)) {

          setTimeout(() => {

            window.scrollTo(0, 0);

          }, 0);

        }

      });

  }

  scrollTop(): void {

    if (isPlatformBrowser(this.platformId)) {

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });

    }

  }

}