# Responsive Design & Mobile-First Guidelines

## 🎯 Mobile-First Philosophy

The website is designed with a mobile-first approach, ensuring exceptional experiences on all devices:

```
Mobile (480px) → Tablet (768px) → Desktop (1024px+) → Wide (1200px+)
```

---

## 📱 Device Specifications

### Breakpoints
```scss
/* Mobile phones */
@media (max-width: 480px) { }

/* Tablets */
@media (max-width: 768px) { }

/* Small laptops */
@media (max-width: 1024px) { }

/* Desktops */
@media (max-width: 1200px) { }

/* Large screens */
@media (min-width: 1200px) { }
```

### Typical Device Sizes
| Device | Width | Breakpoint |
|--------|-------|-----------|
| iPhone SE | 375px | Mobile |
| iPhone 12/13 | 390px | Mobile |
| iPhone 14 Pro | 393px | Mobile |
| iPad | 768px | Tablet |
| iPad Pro | 1024px | Tablet |
| MacBook Air | 1440px | Desktop |
| Desktop | 1920px+ | Wide |

---

## 🎨 Responsive Typography

Text scales automatically based on viewport:

```scss
/* Fluid text sizing */
h1 { font-size: clamp(2rem, 5vw, 3.5rem); }
h2 { font-size: clamp(1.75rem, 4vw, 2.5rem); }
h3 { font-size: clamp(1.5rem, 3vw, 2rem); }

/* Results in: */
/* 480px:  2rem, 1.75rem, 1.5rem */
/* 768px:  2.5rem, 2rem, 1.75rem */
/* 1200px: 3.5rem, 2.5rem, 2rem */
```

---

## 📐 Responsive Grids

### Three-Column Grid
```html
<!-- Desktop: 3 columns | Tablet: 2 columns | Mobile: 1 column -->
<div class="grid grid-cols-3">
  <div class="card">Item 1</div>
  <div class="card">Item 2</div>
  <div class="card">Item 3</div>
  <div class="card">Item 4</div>
  <div class="card">Item 5</div>
  <div class="card">Item 6</div>
</div>
```

**CSS Implementation:**
```scss
.grid-cols-3 {
  grid-template-columns: repeat(3, 1fr);
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}
```

### Four-Column Grid
```html
<!-- Desktop: 4 columns | Tablet: 2 columns | Mobile: 1 column -->
<div class="grid grid-cols-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
  <div>Item 4</div>
</div>
```

---

## 🖼️ Responsive Images

### Image Container Pattern
```html
<div class="image-wrapper">
  <img 
    src="image.jpg" 
    srcset="image-sm.jpg 480w, image-md.jpg 768w, image-lg.jpg 1200w"
    alt="Descriptive text"
    loading="lazy"
  />
</div>
```

```scss
.image-wrapper {
  width: 100%;
  overflow: hidden;
  border-radius: var(--radius-xl);
  
  img {
    width: 100%;
    height: auto;
    display: block;
    transition: transform var(--transition-base);
  }
  
  &:hover img {
    transform: scale(1.05);
  }
}
```

---

## 🎬 Responsive Layouts

### Two-Column to Single Column
```html
<div class="contact-container">
  <div class="contact-info">Info</div>
  <div class="contact-form">Form</div>
</div>
```

```scss
.contact-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
```

### Flex Direction Change
```html
<div class="feature-row">
  <div class="feature-text">Text content</div>
  <div class="feature-image">Image</div>
</div>
```

```scss
.feature-row {
  display: flex;
  gap: 3rem;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
  }
}
```

---

## 📱 Mobile Navigation

### Collapsible Menu
```html
<nav class="navbar">
  <div class="container">
    <a class="logo" href="/">Logo</a>
    
    <button class="navbar-toggler" data-toggle="collapse">
      <span></span>
      <span></span>
      <span></span>
    </button>
    
    <div class="navbar-menu collapse">
      <ul class="navbar-nav">
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/services">Services</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </div>
  </div>
</nav>
```

```scss
.navbar-toggler {
  display: none;
  
  @media (max-width: 991px) {
    display: block;
  }
}

.navbar-menu {
  @media (max-width: 991px) {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
    
    &.show {
      max-height: 500px;
    }
  }
}
```

---

## 🔘 Responsive Buttons

### Full-Width Mobile Buttons
```html
<div class="button-group">
  <button class="btn btn-primary">Get Started</button>
  <button class="btn btn-secondary">Learn More</button>
</div>
```

```scss
.button-group {
  display: flex;
  gap: 1rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    
    .btn {
      width: 100%;
    }
  }
}
```

---

## 📋 Responsive Tables

### Stacked Table on Mobile
```html
<table class="responsive-table">
  <thead>
    <tr>
      <th>Feature</th>
      <th>Price</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td data-label="Feature">Feature 1</td>
      <td data-label="Price">$99</td>
      <td data-label="Status">Active</td>
    </tr>
  </tbody>
</table>
```

```scss
.responsive-table {
  width: 100%;
  
  @media (max-width: 768px) {
    thead {
      display: none;
    }
    
    tbody, tr, td {
      display: block;
      width: 100%;
    }
    
    tr {
      margin-bottom: 1.5rem;
      border: 1px solid var(--border-light);
      border-radius: var(--radius-lg);
      padding: 1rem;
    }
    
    td {
      padding: 0.5rem 0;
      
      &::before {
        content: attr(data-label);
        font-weight: bold;
        display: inline-block;
        width: 120px;
      }
    }
  }
}
```

---

## 🎯 Viewport Meta Tag

**Always include in `<head>`:**
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

This ensures:
- Proper scaling on mobile devices
- Prevents automatic zoom on input focus (iOS)
- Respects user zoom settings

---

## 👆 Touch-Friendly Design

### Minimum Touch Targets
```scss
/* Minimum 44x44px for touch elements */
button, a, input[type="checkbox"], input[type="radio"] {
  min-width: 44px;
  min-height: 44px;
  padding: min(1rem, 2vw);
}

/* Minimum 8px spacing between targets */
.button-group {
  gap: 0.5rem;
  
  @media (max-width: 768px) {
    gap: 0.5rem; /* Maintain minimum spacing */
  }
}
```

### Hover vs Touch States
```scss
.interactive-element {
  /* Hover state for desktop */
  &:hover {
    background: var(--primary-light);
  }
  
  /* Touch state for mobile */
  @media (hover: none) {
    &:active {
      background: var(--primary-dark);
    }
  }
}
```

---

## 🎪 Responsive Spacing

Spacing adjusts automatically:
```scss
:root {
  --spacing-lg: 1.5rem;  /* Desktop */
  
  @media (max-width: 768px) {
    --spacing-lg: 1.25rem;  /* Tablet */
  }
  
  @media (max-width: 480px) {
    --spacing-lg: 1rem;  /* Mobile */
  }
}

section {
  padding: var(--spacing-4xl) 0;  /* Automatically scales */
}
```

---

## 📋 Container Queries

For component-level responsiveness:
```scss
.card-container {
  container-type: inline-size;
}

.card {
  /* Adapt based on container width, not viewport */
  @container (max-width: 400px) {
    padding: 1rem;
    font-size: 0.9rem;
  }
  
  @container (min-width: 400px) {
    padding: 2rem;
    font-size: 1rem;
  }
}
```

---

## 🔍 Testing Checklist

### Mobile Devices (480px)
- [ ] Text readable without zoom
- [ ] Buttons are 44x44px minimum
- [ ] Menus collapse to hamburger
- [ ] Images scale properly
- [ ] Forms stack vertically
- [ ] No horizontal scrolling
- [ ] Touch interactions work

### Tablets (768px)
- [ ] Grid shows 2 columns
- [ ] Images optimal size
- [ ] Navigation balanced
- [ ] Forms have good spacing
- [ ] Touch targets comfortable

### Desktops (1024px+)
- [ ] Grid shows full columns
- [ ] Multi-column layouts work
- [ ] Hover effects visible
- [ ] Typography scales correctly
- [ ] Maximum width enforced

### Cross-Browser Testing
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (iOS & macOS)
- [ ] Mobile browsers
- [ ] Screen readers

---

## 🎯 Performance Optimization

### Responsive Image Loading
```html
<!-- Load appropriate resolution -->
<picture>
  <source media="(max-width: 768px)" srcset="image-mobile.jpg">
  <source media="(max-width: 1024px)" srcset="image-tablet.jpg">
  <img src="image-desktop.jpg" alt="Description">
</picture>
```

### Media Query Performance
```scss
/* Good: specific, targeted queries */
@media (max-width: 768px) {
  .menu { display: none; }
}

/* Avoid: overly complex queries */
@media (min-width: 480px) and (max-width: 768px) and (orientation: portrait) {
  /* Overly specific */
}
```

### CSS Size Optimization
- Use CSS variables to avoid repetition
- Combine similar media queries
- Minify final CSS output
- Use gzip compression

---

## 📊 Responsive Type Sizes

**Recommended minimum sizes:**
- Body text: 16px on mobile, 18px on desktop
- Headings: Scale proportionally
- Form inputs: 16px (prevents auto-zoom on iOS)

---

## 🌐 Internationalization (i18n)

**Adjust for text expansion:**
```scss
.card-title {
  /* English: ~25 characters average */
  /* German: ~30 characters average */
  /* Chinese: ~12 characters average */
  
  min-height: 60px; /* Flexible height for expansion */
  word-break: break-word;
}
```

---

## 🔄 Progressive Enhancement

Design works without JavaScript:
1. Semantic HTML structure
2. CSS-based navigation
3. Form submission without JS
4. Graceful degradation
5. Performance on slow networks

---

## ✅ Responsive Validation

**Before deployment, verify:**
- [ ] All text legible on mobile
- [ ] All interactive elements touchable
- [ ] All images display correctly
- [ ] No horizontal overflow
- [ ] Forms work on mobile
- [ ] Navigation accessible on mobile
- [ ] Loading states visible
- [ ] Error states clear
- [ ] Success feedback visible
- [ ] Animations smooth on all devices
- [ ] Network throttling tested (3G/4G)
- [ ] Battery saver mode tested
- [ ] Dark mode tested
- [ ] Print styles tested
- [ ] Accessibility audit passed

---

**Last Updated**: 2024
**Status**: Production Ready ✅
