# Pre-Deployment Checklist

## 🎯 Objective
Ensure the website is ready for production deployment.

## ✅ Required Steps Before Deployment

### 1. Configuration Update
- [ ] Update `src/app/environment.prod.ts` with:
  - [ ] Real API endpoint URL
  - [ ] Google Analytics ID (if using)
  - [ ] Actual company email
  - [ ] Actual phone number
  - [ ] Actual office address
  - [ ] Business hours

- [ ] Update `public/robots.txt`:
  - [ ] Replace domain in Sitemap line with your domain
  - [ ] Configure Crawl-delay if needed

- [ ] Update `public/sitemap.xml`:
  - [ ] Replace all domain URLs with your domain
  - [ ] Update lastmod dates
  - [ ] Verify all URLs are correct

- [ ] Update `src/index.html`:
  - [ ] Update og:image URL (social media preview)
  - [ ] Update twitter:image URL
  - [ ] Verify canonical URL is correct

### 2. SSL/HTTPS Setup
- [ ] Request SSL certificate from your hosting provider
- [ ] Update .htaccess to redirect HTTP to HTTPS:
  ```
  # Uncomment these lines in public/.htaccess:
  # RewriteEngine On
  # RewriteCond %{HTTPS} off
  # RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  ```
- [ ] Test HTTPS access
- [ ] Verify certificate is valid
- [ ] Update all URLs to HTTPS in environment files

### 3. Build & Optimize
- [ ] Run production build: `npm run build`
- [ ] Verify no build errors (warnings OK)
- [ ] Check bundle size is acceptable (609.65 kB)
- [ ] Test production build locally

### 4. Testing
- [ ] Test on Chrome browser
- [ ] Test on Firefox browser
- [ ] Test on Safari browser
- [ ] Test on Edge browser
- [ ] Test on mobile devices (iPhone, Android)
- [ ] Test all navigation links
- [ ] Test all forms (contact, consultation, etc.)
- [ ] Test file downloads (if any)
- [ ] Test API calls are working
- [ ] Check console for JavaScript errors

### 5. Performance Validation
- [ ] Run Google PageSpeed Insights audit
  - [ ] Desktop score ≥ 85
  - [ ] Mobile score ≥ 85
- [ ] Check Core Web Vitals:
  - [ ] LCP (Largest Contentful Paint) < 2.5s
  - [ ] FID (First Input Delay) < 100ms
  - [ ] CLS (Cumulative Layout Shift) < 0.1
- [ ] Test on slow 3G connection (Chrome DevTools)
- [ ] Verify images are optimized
- [ ] Check caching headers are set

### 6. SEO Validation
- [ ] Verify meta tags in source:
  ```bash
  curl https://www.yoursite.com | grep -i "meta name="
  ```
- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Verify robots.txt is accessible:
  ```
  https://www.yoursite.com/robots.txt
  ```
- [ ] Verify sitemap.xml is accessible:
  ```
  https://www.yoursite.com/sitemap.xml
  ```
- [ ] Request URL indexing in Google Search Console

### 7. Security Validation
- [ ] Verify security headers are present:
  ```bash
  curl -I https://www.yoursite.com
  ```
  - [ ] X-Frame-Options: SAMEORIGIN
  - [ ] X-Content-Type-Options: nosniff
  - [ ] X-XSS-Protection present
  - [ ] Referrer-Policy present

- [ ] Run security scanner (e.g., Mozilla Observatory):
  - [ ] Check for vulnerabilities
  - [ ] Address any critical issues

- [ ] Check for mixed content:
  ```bash
  curl https://www.yoursite.com | grep "http://"
  ```
  - [ ] No unencrypted resources on HTTPS site

- [ ] Verify no sensitive data exposed:
  - [ ] No API keys in code
  - [ ] No credentials visible
  - [ ] No internal URLs exposed

### 8. Analytics Setup
- [ ] Install Google Analytics:
  - [ ] Add tracking ID to environment.prod.ts
  - [ ] Verify tracking is working
  - [ ] Create goals and conversions
  - [ ] Set up filters (exclude internal traffic)

- [ ] (Optional) Set up error tracking:
  - [ ] Configure Sentry, LogRocket, or similar
  - [ ] Test error notification
  - [ ] Set up alerts

### 9. Monitoring Setup
- [ ] Set up uptime monitoring:
  - [ ] UptimeRobot
  - [ ] Pingdom
  - [ ] Or similar service

- [ ] Configure email alerts for:
  - [ ] Website downtime
  - [ ] SSL certificate expiration
  - [ ] Errors and exceptions

- [ ] Set up performance monitoring:
  - [ ] Google Analytics Real-time
  - [ ] Server monitoring
  - [ ] Database monitoring (if applicable)

### 10. Backup & Recovery
- [ ] Create full backup of website
- [ ] Store backup in secure location
- [ ] Document recovery procedure
- [ ] Test backup restoration

### 11. Domain & DNS
- [ ] Update DNS records:
  - [ ] A record pointing to hosting server
  - [ ] MX records for email (if applicable)
  - [ ] TXT records for SPF, DKIM (if applicable)

- [ ] Configure subdomain redirects:
  - [ ] www.domain.com → domain.com (or vice versa)
  - [ ] old-domain.com → new-domain.com (if migrating)

- [ ] Verify DNS propagation:
  ```bash
  nslookup domain.com
  dig domain.com
  ```

### 12. Email & Support
- [ ] Set up contact form responses:
  - [ ] Configure email delivery
  - [ ] Test form submission
  - [ ] Verify emails are received

- [ ] Set up support channels:
  - [ ] Email address active
  - [ ] Phone line configured
  - [ ] Chat support (if applicable)

### 13. Analytics & Reporting
- [ ] Create analytics dashboard
- [ ] Set up weekly/monthly reports
- [ ] Configure custom dashboards for:
  - [ ] Traffic sources
  - [ ] User behavior
  - [ ] Conversion rates
  - [ ] Error rates

### 14. Documentation
- [ ] Update README.md with live URL
- [ ] Document deployment process
- [ ] Create runbook for common issues
- [ ] Update status page (if applicable)

### 15. Post-Launch Tasks
- [ ] Monitor traffic in first 24 hours
- [ ] Check for errors/issues
- [ ] Verify all pages are ranking in Google
- [ ] Update social media links
- [ ] Announce launch to stakeholders
- [ ] Schedule follow-up review in 1 week

---

## 📊 Deployment Verification Table

| Item | Status | Notes |
|------|--------|-------|
| Configuration Updated | ⬜ | |
| SSL/HTTPS Ready | ⬜ | |
| Build Successful | ⬜ | |
| Testing Complete | ⬜ | |
| Performance Valid | ⬜ | |
| SEO Ready | ⬜ | |
| Security Verified | ⬜ | |
| Analytics Setup | ⬜ | |
| Monitoring Ready | ⬜ | |
| Backup Created | ⬜ | |
| DNS Configured | ⬜ | |
| Email Ready | ⬜ | |
| Analytics Dashboard | ⬜ | |
| Documentation Ready | ⬜ | |
| **DEPLOYMENT READY** | ⬜ | |

---

## 🚨 Common Issues & Solutions

### Issue: 404 Errors on All Pages
**Solution**: 
- [ ] Verify .htaccess is uploaded to root
- [ ] Check server supports mod_rewrite
- [ ] Verify RewriteEngine is on

### Issue: Mixed Content Warning (HTTPS with HTTP resources)
**Solution**:
- [ ] Update all URLs to HTTPS
- [ ] Check external resources (CDN, etc.) are HTTPS
- [ ] Update Angular environment files

### Issue: Slow Page Load
**Solution**:
- [ ] Verify gzip compression is enabled
- [ ] Check server response time
- [ ] Optimize images
- [ ] Enable browser caching
- [ ] Consider CDN for static assets

### Issue: Poor Google PageSpeed Score
**Solution**:
- [ ] Optimize images (use WebP format)
- [ ] Lazy load images
- [ ] Minimize CSS/JS
- [ ] Implement service worker
- [ ] Use font-display: swap

### Issue: SSL Certificate Not Recognized
**Solution**:
- [ ] Verify certificate is for correct domain
- [ ] Check certificate is not expired
- [ ] Verify certificate chain is correct
- [ ] Contact hosting provider

### Issue: Sitemap Not Indexing
**Solution**:
- [ ] Verify sitemap.xml is valid XML
- [ ] Check URLs in sitemap are accessible
- [ ] Submit to Google Search Console
- [ ] Check robots.txt allows indexing

---

## 📞 Emergency Contacts

- **Hosting Provider Support**: _______________
- **SSL Certificate Provider**: _______________
- **Domain Registrar**: _______________
- **Email Hosting**: _______________
- **Developer/Deployment Lead**: _______________

---

## ✅ Sign-Off

**Date**: _________________

**Prepared by**: _________________

**Reviewed by**: _________________

**Approved by**: _________________

**Deployed by**: _________________

**Deployment Date/Time**: _________________

---

**Next Review Date**: _________________

---

**Status**: 🟢 Ready for Production / 🟡 Pending / 🔴 Not Ready

**Notes**: 

---

*This checklist should be completed and signed before deploying to production.*
