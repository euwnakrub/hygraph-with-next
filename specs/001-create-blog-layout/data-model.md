# Data Model: Gaming Blog Layout

## Component Data Structures

### Header Component

```javascript
// Header component props
interface HeaderProps {
  title: string; // Site title (default: "GameZone")
  tagline?: string; // Optional tagline text
  className?: string; // Additional CSS classes
}

// Header component state (if needed)
interface HeaderState {
  isSticky: boolean; // Sticky header behavior
}
```

### Footer Component

```javascript
// Footer component props
interface FooterProps {
  copyrightYear?: number; // Copyright year (default: current year)
  siteName?: string; // Site name for copyright (default: "GameZone")
  additionalText?: string; // Additional footer text
  className?: string; // Additional CSS classes
}
```

### Layout Component

```javascript
// Root layout props
interface LayoutProps {
  children: React.ReactNode; // Page content
  metadata?: {
    title?: string,
    description?: string,
  };
}
```

## Theme Configuration

### Color System Data Structure

```javascript
// Theme colors using Tailwind @theme directive
const themeColors = {
  // Primary brand colors
  primary: {
    50: "#eff6ff",
    100: "#dbeafe",
    200: "#bfdbfe",
    300: "#93c5fd",
    400: "#60a5fa",
    500: "#3b82f6", // Primary blue
    600: "#2563eb",
    700: "#1d4ed8",
    800: "#1e40af",
    900: "#1e3a8a",
  },

  // Indigo accent colors
  indigo: {
    50: "#eef2ff",
    100: "#e0e7ff",
    200: "#c7d2fe",
    300: "#a5b4fc",
    400: "#818cf8",
    500: "#6366f1", // Primary indigo
    600: "#4f46e5",
    700: "#4338ca",
    800: "#3730a3",
    900: "#312e81",
  },

  // Neutral greys
  gray: {
    50: "#f9fafb", // Background primary
    100: "#f3f4f6",
    200: "#e5e7eb", // Border color
    300: "#d1d5db",
    400: "#9ca3af",
    500: "#6b7280", // Text secondary
    600: "#4b5563",
    700: "#374151",
    800: "#1f2937", // Footer background
    900: "#111827", // Text primary
  },
};

// Semantic color mappings
const semanticColors = {
  background: {
    primary: "gray-50", // Main page background
    secondary: "white", // Component backgrounds
    accent: "primary-50", // Subtle accent areas
  },

  text: {
    primary: "gray-900", // Main text
    secondary: "gray-600", // Secondary text
    accent: "primary-600", // Link/accent text
  },

  border: {
    default: "gray-200", // Default borders
    accent: "primary-200", // Accent borders
  },
};
```

## Layout Structure

### Page Layout Hierarchy

```
RootLayout
├── Header
│   ├── Container
│   │   ├── SiteTitle (with gradient)
│   │   └── Tagline
│   └── HeaderShadow/Border
├── Main
│   ├── Container
│   └── PageContent (children)
└── Footer
    ├── Container
    └── CopyrightText
```

### Responsive Breakpoints Data

```javascript
const breakpoints = {
  sm: "640px", // Tablets
  md: "768px", // Small desktop
  lg: "1024px", // Large desktop
  xl: "1280px", // Extra large
};

// Container max-widths
const containerSizes = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1200px", // Max content width
};
```

## Component State Management

### Local State Requirements

```javascript
// No complex state management needed
// Components use local state only:

// Header: No state required (static)
// Footer: No state required (static)
// Layout: No state required (pass-through)

// Future blog data (when needed):
interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: Date;
  category: string;
  tags: string[];
}

// Dummy data structure for future use:
const dummyPosts: BlogPost[] = [
  // Will be populated when blog content is added
];
```

## CSS Custom Properties

### Theme CSS Variables

```css
:root {
  /* Generated from Tailwind @theme directive */
  --color-primary-500: 59 130 246; /* #3b82f6 */
  --color-indigo-500: 99 102 241; /* #6366f1 */
  --color-gray-50: 249 250 251; /* #f9fafb */
  --color-gray-900: 17 24 39; /* #111827 */

  /* Semantic mappings */
  --bg-primary: var(--color-gray-50);
  --bg-secondary: 255 255 255; /* white */
  --text-primary: var(--color-gray-900);
  --text-secondary: var(--color-gray-600);
}
```

## Validation Rules

### Component Props Validation

```javascript
// Header validation
const validateHeaderProps = (props) => {
  return {
    title: props.title || "GameZone",
    tagline: props.tagline || "Your Ultimate Gaming Experience",
  };
};

// Footer validation
const validateFooterProps = (props) => {
  return {
    copyrightYear: props.copyrightYear || new Date().getFullYear(),
    siteName: props.siteName || "GameZone",
  };
};
```

## Accessibility Data

### ARIA Labels and Roles

```javascript
// Component accessibility metadata
const a11yData = {
  header: {
    role: "banner",
    ariaLabel: "Site header",
  },

  main: {
    role: "main",
    ariaLabel: "Main content",
  },

  footer: {
    role: "contentinfo",
    ariaLabel: "Site footer",
  },

  navigation: {
    role: "navigation",
    ariaLabel: "Main navigation",
  },
};
```

## Entity Relationships

1. **Layout** contains **Header** and **Footer**
2. **Header** displays **Site Branding**
3. **Footer** displays **Copyright Information**
4. **Theme** provides **Colors** to all components
5. **Container** wraps content with max-width constraints

No complex data relationships required for this layout-focused feature.
