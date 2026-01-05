# Website Architecture

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.js       # Navigation header
│   ├── Footer.js       # Footer component
│   ├── HeroSection.js  # Hero section with animated text
│   ├── AboutPreview.js # About preview section (homepage)
│   ├── WorkSection.js  # Portfolio/work showcase
│   ├── ServicesSection.js # Services listing (homepage)
│   ├── TestimonialsSection.js # Client testimonials
│   ├── PartnersSection.js # Partner logos marquee
│   ├── ContactSection.js # Contact form section
│   ├── ImageWithFallback.js # Image component with fallback
│   └── DecorativeElements.js # Decorative UI elements
│
├── pages/              # Page components
│   ├── Home.js         # Homepage (composes sections)
│   ├── About.js        # About page
│   ├── Services.js     # Services/Solutions page (all services)
│   ├── ServiceDetail.js # Individual service detail page
│   ├── Contact.js      # Contact page
│   └── News.js         # News/Articles page
│
├── App.js              # Main app component with routing
├── index.js            # Entry point
└── index.css           # Global styles
```

## Routing Structure

- `/` - Homepage (Home.js)
- `/about` - About page
- `/services` - All services/solutions page
- `/services/:id` - Individual service detail page
- `/contact` - Contact page
- `/news` - News and articles page

## Component Hierarchy

### Homepage Sections (in order):
1. HeroSection - Hero with animated text
2. AboutPreview - About preview section
3. WorkSection - Portfolio showcase with Behance embed
4. ServicesSection - Services overview
5. TestimonialsSection - Client testimonials
6. PartnersSection - Partner logos (3-row marquee)
7. ContactSection - Contact form

### Key Design Patterns:
- **Component-based**: Each section is a reusable component
- **Page-based routing**: Each route renders a page component
- **Section composition**: Homepage composes multiple sections
- **Shared components**: Header and Footer are global

## File Organization

- **Components**: Reusable UI components used across pages
- **Pages**: Full page components that compose sections
- **Utils**: Utility functions (currently empty after cleanup)
- **CSS**: Component-scoped CSS files (one per component)

## Clean Architecture Principles

✅ **Single Responsibility**: Each component has one clear purpose
✅ **DRY (Don't Repeat Yourself)**: Shared components prevent duplication
✅ **Separation of Concerns**: Components, pages, and styles are separated
✅ **No Dead Code**: All unused files have been removed

## Removed Files (Cleanup)

The following unused/duplicate files were removed:
- `components/AboutSection.js` (replaced by AboutPreview)
- `components/CTASection.js` (unused)
- `pages/Portfolio.js` (duplicate of WorkSection)
- `pages/Blog.js` (replaced by News.js)
- `pages/CaseStudies.js` (unused)
- `utils/linkedInImageExtractor.js` (unused)
- `utils/navigation.js` (unused)
- `pages/pages.css` (unused generic styles)

