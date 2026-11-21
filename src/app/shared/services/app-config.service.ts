import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

interface Environment {
  production: boolean;
  apiUrl: string;
  seo: {
    title: string;
    description: string;
    keywords?: string;
    author: string;
    image: string;
  };
  analytics: {
    googleAnalyticsId: string;
    enabled: boolean;
  };
  security: {
    contentSecurityPolicy: boolean;
    corsEnabled: boolean;
    httpsOnly: boolean;
  };
  performance: {
    lazyLoadImages: boolean;
    enableServiceWorker: boolean;
    cachingStrategy: string;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
    businessHours: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {
  private environment: Environment = {
    production: false,
    apiUrl: 'http://localhost:3000',
    seo: {
      title: 'Deeptimaan Info Systems - IT Services & Solutions',
      description: 'Professional IT consulting, staffing, development, and business solutions',
      keywords: 'IT consulting, IT staffing, software development, business solutions',
      author: 'Deeptimaan Info Systems',
      image: 'https://www.deeptimaan.com/assets/og-image.jpg',
    },
    analytics: {
      googleAnalyticsId: 'G-XXXXXXXXXX',
      enabled: true,
    },
    security: {
      contentSecurityPolicy: true,
      corsEnabled: true,
      httpsOnly: true,
    },
    performance: {
      lazyLoadImages: true,
      enableServiceWorker: true,
      cachingStrategy: 'aggressive',
    },
    contact: {
      email: 'info@deeptimaan.com',
      phone: '+91-XXX-XXX-XXXX',
      address: 'Your Address Here',
      businessHours: 'Monday - Friday: 9:00 AM - 6:00 PM IST',
    },
  };

  constructor(
    private titleService: Title,
    private metaService: Meta
  ) {}

  /**
   * Initialize application with SEO metadata
   */
  initializeApp(): void {
    this.setSeoTags(
      this.environment.seo.title,
      this.environment.seo.description,
      this.environment.seo.keywords
    );
  }

  /**
   * Set page title and meta tags for SEO
   */
  setSeoTags(title: string, description: string, keywords?: string): void {
    this.titleService.setTitle(title);
    
    this.updateMetaTag('name', 'description', description);
    if (keywords) {
      this.updateMetaTag('name', 'keywords', keywords);
    }
    
    // Open Graph tags
    this.updateMetaTag('property', 'og:title', title);
    this.updateMetaTag('property', 'og:description', description);
    
    // Twitter Card tags
    this.updateMetaTag('name', 'twitter:title', title);
    this.updateMetaTag('name', 'twitter:description', description);
  }

  /**
   * Update or add meta tag
   */
  private updateMetaTag(attrName: string, attrValue: string, content: string): void {
    const tag = this.metaService.getTag(`${attrName}='${attrValue}'`);
    if (tag) {
      this.metaService.updateTag({ [attrName]: attrValue, content });
    } else {
      this.metaService.addTag({ [attrName]: attrValue, content });
    }
  }

  /**
   * Get environment configuration
   */
  getEnvironment() {
    return this.environment;
  }

  /**
   * Check if production environment
   */
  isProduction(): boolean {
    return this.environment.production;
  }

  /**
   * Get API URL
   */
  getApiUrl(): string {
    return this.environment.apiUrl;
  }

  /**
   * Get contact information
   */
  getContactInfo() {
    return this.environment.contact;
  }

  /**
   * Check if analytics is enabled
   */
  isAnalyticsEnabled(): boolean {
    return this.environment.analytics.enabled;
  }

  /**
   * Get analytics ID
   */
  getAnalyticsId(): string | null {
    return this.environment.analytics.enabled ? this.environment.analytics.googleAnalyticsId : null;
  }
}
