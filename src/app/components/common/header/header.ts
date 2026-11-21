import { Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';
import { AppConstants } from '../constants/app-constants.const';


@Component({
  selector: 'app-header',
  imports: [RouterModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatToolbarModule,
    MatMenuModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class  Header {
  constants = AppConstants;


  @ViewChild('navbarCollapse')
  navbarCollapse!: ElementRef;

  constructor(private router: Router) {}

  closeMenu(): void {

    // MOBILE ONLY
    if (window.innerWidth < 992) {

      const navbar =
        this.navbarCollapse.nativeElement;

      // REMOVE BOOTSTRAP SHOW CLASS
      navbar.classList.remove('show');

      // RESET TOGGLER BUTTON
      const toggler =
        document.querySelector('.navbar-toggler');

      toggler?.setAttribute(
        'aria-expanded',
        'false'
      );
    }
  }

  navigateToConsultation(): void {
    this.router.navigate(['/consultation']);
  }
}