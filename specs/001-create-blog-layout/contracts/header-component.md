# Header Component Contract

## Component Interface

### Props Schema

```javascript
interface HeaderProps {
  title?: string; // Site title (default: "GameZone")
  tagline?: string; // Optional tagline text (default: "Your Ultimate Gaming Experience")
  className?: string; // Additional CSS classes for customization
}
```

### Default Props

```javascript
const defaultProps = {
  title: "GameZone",
  tagline: "Your Ultimate Gaming Experience",
  className: "",
};
```

## Visual Contract

### Required Elements

1. **Site Title**: Displayed as h1 element with gradient text styling
2. **Tagline**: Displayed as secondary text next to title
3. **Container**: Wrapped in responsive container with proper spacing
4. **Background**: Clean white background with subtle border/shadow

### Styling Requirements

- **Title**: Large font size (1.875rem), bold weight (800), gradient colors (primary-600 to indigo-600)
- **Tagline**: Smaller font (0.875rem), muted color (gray-600), italic style
- **Header**: Sticky positioning, white background, border bottom, box shadow
- **Container**: Max width 1200px, centered, horizontal padding

### Responsive Behavior

- **Mobile (< 768px)**: Stack title and tagline vertically, hide tagline if needed
- **Tablet (768px+)**: Side-by-side layout with proper spacing
- **Desktop (1024px+)**: Full layout with optimal spacing

## Accessibility Contract

### ARIA Requirements

```javascript
<header role="banner" aria-label="Site header">
  <div className="container">
    <h1 aria-label="Site title">GameZone</h1>
    <span aria-label="Site tagline">Your Ultimate Gaming Experience</span>
  </div>
</header>
```

### Keyboard Navigation

- Header should not trap focus
- Title should be properly announced by screen readers
- Semantic HTML structure with h1 for title

## CSS Contract

### Required Classes

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background-color: white;
  border-bottom: 1px solid theme(colors.gray.200);
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}

.site-title {
  font-size: 1.875rem;
  font-weight: 800;
  background: linear-gradient(
    135deg,
    theme(colors.primary.600),
    theme(colors.indigo.600)
  );
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.025em;
}

.tagline {
  color: theme(colors.gray.600);
  font-size: 0.875rem;
  font-style: italic;
  margin-left: 1rem;
}
```

### Responsive Classes

```css
@media (max-width: 768px) {
  .site-title {
    font-size: 1.5rem;
  }

  .tagline {
    display: none; /* Hide on mobile if needed */
  }
}
```

## Integration Contract

### Usage Example

```javascript
import Header from './components/Header';

// Basic usage
<Header />

// With custom props
<Header
  title="Custom Gaming Site"
  tagline="Custom Tagline"
  className="custom-header-class"
/>
```

### Layout Integration

- Must be placed at the top of the layout before main content
- Should be outside of main content container
- Works with Next.js App Router layout pattern

## Performance Contract

### Bundle Size

- Component should be lightweight (< 2KB gzipped)
- No unnecessary dependencies
- Efficient CSS classes

### Rendering

- Static component (no client-side state)
- Server-side rendering compatible
- Fast hydration (no layout shift)

## Testing Contract

### Manual Verification Steps

1. **Visual Check**: Verify title and tagline are displayed correctly
2. **Responsive Check**: Test on mobile, tablet, and desktop sizes
3. **Accessibility Check**: Verify with screen reader and keyboard navigation
4. **Sticky Behavior**: Confirm header sticks to top when scrolling
5. **Gradient Effect**: Verify title gradient renders properly across browsers

### Browser Compatibility

- Chrome 90+: Full support
- Firefox 88+: Full support
- Safari 14+: Full support
- Edge 90+: Full support

No automated testing per constitutional requirements.
