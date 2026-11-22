import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/home/home').then((m) => m.Home),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./components/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./components/contact/contact').then((m) => m.Contact),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./components/auth/register/register').then((m) => m.Register),
  },
  {
    path: 'about-us',
    loadComponent: () =>
      import('./components/about-us/about-us').then((m) => m.AboutUs),
  },
  {
    path: 'vision',
    loadComponent: () =>
      import('./components/our-vision/our-vision').then((m) => m.OurVision),
  },
  {
    path: 'clients',
    loadComponent: () =>
      import('./components/clients/clients').then((m) => m.Clients),
  },
  {
    path: 'testimonials',
    loadComponent: () =>
      import('./components/clients/clients').then((m) => m.Clients),
  },
  {
    path: 'services',
    loadComponent: () =>
      import('./components/common/services/services').then((m) => m.Services),
  },
  {
    path: 'careers',
    loadComponent: () =>
      import('./components/career/career').then((m) => m.Career),
  },
  {
    path: 'consultation',
    loadComponent: () =>
      import('./components/consultation/consultation').then((m) => m.Consultation),
  },
  {
    path: 'it-staffing',
    loadComponent: () =>
      import('./components/services/it-staffing/it-staffing').then((m) => m.ItStaffingComponent),
  },
  {
    path: 'it-development',
    loadComponent: () =>
      import('./components/services/it-development/it-development').then((m) => m.ItDevelopment),
  },
  {
    path: 'it-consulting',
    loadComponent: () =>
      import('./components/services/it-consulting/it-consulting').then((m) => m.ItConsulting),
  },
  {
    path: 'hire-developer',
    loadComponent: () =>
      import('./components/hire-developer/hire-developer').then((m) => m.HireDeveloper),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./components/common/not-found/not-found').then((m) => m.NotFound),
  },
];
