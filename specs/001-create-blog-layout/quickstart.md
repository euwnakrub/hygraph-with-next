# Quickstart Guide: Gaming Blog Layout

## Overview

This guide walks through setting up and implementing the GameZone gaming blog layout with modern design, clean components, and responsive styling.

## Prerequisites

- Node.js 18+ installed
- Existing Next.js 15.5.4 project with App Router
- Tailwind CSS 4 configured
- Basic understanding of React components

## Quick Setup (5 minutes)

### 1. Install Required Dependencies

```bash
# Install shadcn/ui dependencies
npm install @radix-ui/react-slot class-variance-authority clsx tailwind-merge

# Install shadcn/ui CLI (optional, for future components)
npx shadcn-ui@latest init
```

### 2. Configure Tailwind Theme

Update your `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },
        indigo: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
        },
      },
    },
  },
  plugins: [],
};
```

### 3. Update Global CSS

Replace `src/app/globals.css` content:

```css
@import "tailwindcss";

/* Reset and base styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen,
    Ubuntu, Cantarell, sans-serif;
  background-color: theme(colors.gray.50);
  color: theme(colors.gray.900);
  line-height: 1.6;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Layout utilities */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

@media (max-width: 768px) {
  .container {
    padding: 0 0.75rem;
  }
}

/* Header styles */
.site-header {
  background-color: white;
  border-bottom: 1px solid theme(colors.gray.200);
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-content {
  display: flex;
  align-items: center;
  padding: 1rem 0;
}

.site-title {
  font-size: 1.875rem;
  font-weight: 800;
  background: linear-gradient(
    135deg,
    theme(colors.primary.600),
    theme(colors.indigo.600)
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-decoration: none;
  letter-spacing: -0.025em;
}

.tagline {
  color: theme(colors.gray.600);
  font-size: 0.875rem;
  margin-left: 1rem;
  font-style: italic;
}

/* Main content */
.main-content {
  flex: 1;
  padding: 2rem 0;
}

/* Footer styles */
.site-footer {
  background-color: theme(colors.gray.800);
  color: theme(colors.gray.300);
  border-top: 1px solid theme(colors.gray.700);
  margin-top: auto;
}

.footer-content {
  padding: 2rem 0;
  text-align: center;
}

.copyright {
  font-size: 0.875rem;
  color: theme(colors.gray.400);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .site-title {
    font-size: 1.5rem;
  }

  .tagline {
    display: none;
  }

  .header-content {
    flex-direction: column;
    gap: 0.5rem;
  }
}
```

## Component Implementation (10 minutes)

### 1. Create Header Component

Create `src/app/components/Header.js`:

```javascript
export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <div className="header-content">
          <div style={{ display: "flex", alignItems: "center" }}>
            <h1 className="site-title">GameZone</h1>
            <span className="tagline">Your Ultimate Gaming Experience</span>
          </div>
        </div>
      </div>
    </header>
  );
}
```

### 2. Create Footer Component

Create `src/app/components/Footer.js`:

```javascript
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <p className="copyright">
            © {currentYear} GameZone. All rights reserved. Built for gamers, by
            gamers.
          </p>
        </div>
      </div>
    </footer>
  );
}
```

### 3. Update Layout Component

Update `src/app/layout.js`:

```javascript
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata = {
  title: "GameZone - Your Ultimate Gaming Experience",
  description:
    "Modern gaming blog with latest gaming news, reviews, and insights",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="main-content">
          <div className="container">{children}</div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
```

### 4. Create Basic Home Page

Update `src/app/page.js`:

```javascript
export default function HomePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-4">
        Welcome to GameZone
      </h1>
      <p className="text-gray-600 text-lg">
        Your ultimate gaming experience starts here. Discover the latest gaming
        news, reviews, and insights from the gaming community.
      </p>
    </div>
  );
}
```

## Testing Your Implementation (5 minutes)

### 1. Start Development Server

```bash
npm run dev
```

### 2. Manual Verification Checklist

Visit `http://localhost:3000` and verify:

- [ ] **Header**: GameZone title appears with gradient effect
- [ ] **Tagline**: "Your Ultimate Gaming Experience" appears next to title
- [ ] **Layout**: Header at top, content in middle, footer at bottom
- [ ] **Footer**: Copyright with current year appears at bottom
- [ ] **Styling**: Clean white/grey/blue color scheme throughout
- [ ] **Responsive**: Test on mobile, tablet, and desktop sizes
- [ ] **Sticky Header**: Header sticks to top when scrolling

### 3. Browser Testing

Test in multiple browsers:

- Chrome/Chromium
- Firefox
- Safari (if on Mac)
- Edge

### 4. Responsive Testing

Test at these breakpoints:

- Mobile: 375px width
- Tablet: 768px width
- Desktop: 1024px+ width

## Customization Options

### Changing Site Title and Tagline

```javascript
// In Header.js
<h1 className="site-title">Your Site Name</h1>
<span className="tagline">Your Custom Tagline</span>
```

### Adjusting Colors

Modify the color values in `tailwind.config.js` or create CSS custom properties for easy theming.

### Adding Content

Replace the content in `src/app/page.js` with your blog content. The layout will automatically wrap it with header and footer.

## Next Steps

1. **Add Blog Posts**: Create individual blog post pages
2. **Navigation**: Add navigation menu to header
3. **SEO**: Enhance metadata for better search optimization
4. **Performance**: Optimize images and fonts
5. **Analytics**: Add tracking if needed

## Troubleshooting

### Common Issues

1. **Styles not loading**: Ensure Tailwind is properly configured and CSS imports are correct
2. **Gradient text not showing**: Check browser support for `background-clip: text`
3. **Layout not sticky**: Verify flexbox styles on body element
4. **Mobile issues**: Check responsive CSS rules and container padding

### Getting Help

- Check browser console for errors
- Verify file paths and imports
- Test with simplified components first
- Ensure all dependencies are installed

This layout provides a solid foundation for a gaming blog with modern styling and clean code architecture.
