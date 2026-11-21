export const environment = {
  production: true,
  apiUrl: 'https://api.deeptimaan.com',
  
  // SEO Configuration
  seo: {
    title: 'Deeptimaan Info Systems - IT Services & Solutions',
    description: 'Professional IT consulting, staffing, development, and business solutions',
    keywords: 'IT consulting, IT staffing, software development, business solutions',
    author: 'Deeptimaan Info Systems',
    image: 'https://www.deeptimaan.com/assets/og-image.jpg',
  },
  
  // Analytics
  analytics: {
    googleAnalyticsId: 'G-XXXXXXXXXX', // Replace with actual ID
    enabled: true,
  },
  
  // Security
  security: {
    contentSecurityPolicy: true,
    corsEnabled: true,
    httpsOnly: true,
  },
  
  // Performance
  performance: {
    lazyLoadImages: true,
    enableServiceWorker: true,
    cachingStrategy: 'aggressive',
  },
  
  // Contact Information
  contact: {
    email: 'info@deeptimaan.com',
    phone: '+91-XXX-XXX-XXXX',
    address: 'Your Address Here',
    businessHours: 'Monday - Friday: 9:00 AM - 6:00 PM IST',
  },
};

export const developmentEnvironment = {
  production: false,
  apiUrl: 'http://localhost:3000',
  
  seo: {
    title: 'Deeptimaan Info Systems (Dev)',
    description: 'Development environment',
    keywords: '',
    author: 'Deeptimaan Info Systems',
  },
  
  analytics: {
    enabled: false,
  },
  
  security: {
    contentSecurityPolicy: false,
  },
  
  performance: {
    lazyLoadImages: false,
    enableServiceWorker: false,
  },
};
