export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000',
  
  // SEO Configuration
  seo: {
    title: 'Deeptimaan Info Systems - IT Services & Solutions (Dev)',
    description: 'Development environment - Professional IT consulting, staffing, development, and business solutions',
    keywords: 'IT consulting, IT staffing, software development, business solutions',
    author: 'Deeptimaan Info Systems',
    image: 'https://www.deeptimaan.com/assets/og-image.jpg',
  },
  
  // Analytics
  analytics: {
    googleAnalyticsId: 'G-XXXXXXXXXX',
    enabled: false, // Disabled in development
  },
  
  // Security
  security: {
    contentSecurityPolicy: false,
    corsEnabled: true,
    httpsOnly: false,
  },
  
  // Performance
  performance: {
    lazyLoadImages: false,
    enableServiceWorker: false,
    cachingStrategy: 'minimal',
  },
  
  // Contact Information
  contact: {
    email: 'info@deeptimaan.com',
    phone: '+91-XXX-XXX-XXXX',
    address: 'Your Address Here',
    businessHours: 'Monday - Friday: 9:00 AM - 6:00 PM IST',
  },
};
