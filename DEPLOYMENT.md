# Deployment Guide

## Prerequisites

- Node.js v24.10.0 or higher
- npm v11.6.0 or higher
- Angular CLI v21.2.10
- Git

## Development Deployment

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm start
```

The application will be available at `http://localhost:4200`

### 3. Run Tests
```bash
npm test
```

## Production Build

### 1. Build Production Bundle
```bash
npm run build
```

This creates an optimized production build in the `dist/dis-website` directory with:
- Tree-shaking enabled
- Minification enabled
- Lazy-loaded routes
- Pre-rendered static routes
- Output hashing for cache busting

### 2. Build with Server-Side Rendering (SSR)
```bash
npm run build
npm run serve:ssr:dis-website
```

This creates a production build with SSR enabled, allowing:
- Server-side rendering for faster initial page load
- Improved SEO
- Better Core Web Vitals

## Hosting Options

### Apache/cPanel Hosting

1. Build the project: `npm run build`
2. Upload contents of `dist/dis-website/browser` to `public_html/`
3. Upload `.htaccess` file from `public/` directory to `public_html/`
4. Configure SSL certificate (HTTPS)
5. Update DNS records to point to your hosting provider

### Nginx Hosting

1. Build the project: `npm run build`
2. Upload contents of `dist/dis-website/browser` to your web root
3. Configure Nginx with the following snippet:

```nginx
server {
    listen 80;
    listen 443 ssl http2;
    server_name www.deeptimaan.com deeptimaan.com;
    
    root /var/www/dis-website/dist/browser;
    index index.html;
    
    # Gzip compression
    gzip on;
    gzip_types text/plain text/css text/javascript application/javascript;
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|otf)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # API requests
    location /api {
        proxy_pass http://api.deeptimaan.com;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    
    # Angular routing
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
}
```

### Docker Deployment

Create a `Dockerfile`:

```dockerfile
# Build stage
FROM node:24.10.0 AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Runtime stage
FROM node:24.10.0-alpine

WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
RUN npm install --only=production

EXPOSE 4200
CMD ["npm", "run", "serve:ssr:dis-website"]
```

Build and run:
```bash
docker build -t dis-website .
docker run -p 4200:4200 dis-website
```

### AWS Deployment

1. **S3 + CloudFront**
   - Upload `dist/dis-website/browser` to S3 bucket
   - Create CloudFront distribution
   - Configure SSL/TLS certificate

2. **Amplify Hosting**
   - Connect GitHub repository
   - Configure build settings
   - Automatic deployment on git push

3. **EC2 + PM2**
   - Create EC2 instance
   - Install Node.js
   - Deploy with PM2 for process management
   - Configure HTTPS with Let's Encrypt

### Azure Deployment

1. **Azure Static Web Apps**
   - Connect GitHub repository
   - Configure build command: `npm run build`
   - Configure output location: `dist/dis-website/browser`

2. **Azure App Service**
   - Create App Service with Node.js runtime
   - Deploy using Git or Azure CLI
   - Configure custom domain and SSL

## Environment Configuration

Update `src/app/environment.ts` and `src/app/environment.prod.ts` with:

- **API URL**: Backend API endpoint
- **Analytics ID**: Google Analytics or similar
- **Contact Information**: Company details
- **SEO Settings**: Title, description, keywords

## Performance Optimization

1. **Enable Gzip Compression**: Configured in .htaccess / Nginx
2. **Browser Caching**: Static assets cached for 1 year
3. **Lazy Loading**: Routes are lazy-loaded for optimal performance
4. **Bundle Optimization**: Tree-shaking and minification enabled
5. **Image Optimization**: Use WebP format where possible

## Monitoring & Analytics

1. Add Google Analytics ID to `environment.prod.ts`
2. Monitor Core Web Vitals using PageSpeed Insights
3. Set up error tracking (Sentry, LogRocket, etc.)
4. Monitor uptime with services like UptimeRobot

## Security Checklist

- [ ] Enable HTTPS/SSL
- [ ] Update security headers in .htaccess or Nginx
- [ ] Configure CORS properly
- [ ] Remove sensitive data from code
- [ ] Implement Content Security Policy (CSP)
- [ ] Regular security audits
- [ ] Keep dependencies updated

## Troubleshooting

### High Bundle Size
- Check `ng build --stats-json` output
- Use `source-map-explorer` to analyze bundle
- Remove unused dependencies

### 404 Errors
- Ensure Angular routing fallback is configured
- Check `.htaccess` or Nginx configuration

### Slow Performance
- Run `ng build --stats-json` and analyze
- Check if images are optimized
- Verify caching headers are set
- Monitor Core Web Vitals

## Support

For issues or questions, contact: info@deeptimaan.com
