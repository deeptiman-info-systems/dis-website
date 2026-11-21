import {
  Component,
  Inject,
  PLATFORM_ID,
  signal,
  OnInit,
  ErrorHandler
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
import { AppConfigService } from './shared/services/app-config.service';
import { GlobalErrorHandler } from './shared/services/global-error.handler';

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
  styleUrls: ['./app.scss'],
  providers: [
    { provide: ErrorHandler, useClass: GlobalErrorHandler }
  ]
})
export class App implements OnInit {

  protected readonly title = signal('DIS');

  constructor(
    private router: Router,
    private appConfigService: AppConfigService,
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

  ngOnInit(): void {
    this.appConfigService.initializeApp();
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
