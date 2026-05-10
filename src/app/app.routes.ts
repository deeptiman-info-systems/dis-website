import { Routes } from '@angular/router';

export const routes: Routes = [   
  {
    path: '',
    loadComponent: () =>
      import('./components/common/home/home').then((m) => m.Home),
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
      import('./components/common/our-vision/our-vision').then((m) => m.OurVision),
  },
  {
    path: 'clients',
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
    path: '**',
    loadComponent: () =>
      import('./components/common/not-found/not-found').then((m) => m.NotFound),
  },
];
