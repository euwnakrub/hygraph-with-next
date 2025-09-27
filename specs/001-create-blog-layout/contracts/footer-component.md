# Footer Component Contract

## Component Interface

### Props Schema

```javascript
interface FooterProps {
  copyrightYear?: number; // Copyright year (default: current year)
  siteName?: string; // Site name for copyright (default: "GameZone")
  additionalText?: string; // Additional footer text
  className?: string; // Additional CSS classes for customization
}
```

### Default Props

```javascript
const defaultProps = {
  copyrightYear: new Date().getFullYear(),
  siteName: "GameZone",
  additionalText: "Built for gamers, by gamers.",
  className: "",
};
```

## Visual Contract

### Required Elements

1. **Copyright Notice**: "© {year} {siteName}. All rights reserved."
2. **Additional Text**: Gaming-focused tagline or message
3. **Container**: Wrapped in responsive container with proper spacing
4. **Background**: Dark background (gray-800) with light text

### Styling Requirements

- **Background**: Dark gray (gray-800) background
- **Text**: Light gray (gray-300) primary text, gray-400 for copyright
- **Typography**: Small font size (0.875rem), centered alignment
- **Spacing**: Adequate padding (2rem vertical), proper margins
- **Container**: Max width 1200px, centered

### Responsive Behavior

- **All Sizes**: Centered text layout
- **Mobile**: Reduced padding if needed
- **Desktop**: Full padding and spacing

## Accessibility Contract

### ARIA Requirements

```javascript
<footer role="contentinfo" aria-label="Site footer">
  <div className="container">
    <p className="copyright">
      © {year} {siteName}. All rights reserved. {additionalText}
    </p>
  </div>
</footer>
```

### Semantic Structure

- Use semantic `<footer>` element
- Proper paragraph structure for copyright text
- Appropriate text hierarchy

## CSS Contract

### Required Classes

```css
.site-footer {
  background-color: theme(colors.gray.800);
  color: theme(colors.gray.300);
  border-top: 1px solid theme(colors.gray.700);
  margin-top: auto; /* Push to bottom */
}

.footer-content {
  padding: 2rem 0;
  text-align: center;
}

.copyright {
  font-size: 0.875rem;
  color: theme(colors.gray.400);
}

.copyright a {
  color: theme(colors.primary.400);
  text-decoration: none;
  transition: color 0.2s ease;
}

.copyright a:hover {
  color: theme(colors.primary.300);
}
```

### Container Integration

- Footer should stick to bottom of viewport
- Use flexbox layout in parent container
- Footer takes natural height, content area grows

## Integration Contract

### Usage Example

```javascript
import Footer from './components/Footer';

// Basic usage
<Footer />

// With custom props
<Footer
  copyrightYear={2024}
  siteName="My Gaming Blog"
  additionalText="Powered by Next.js"
  className="custom-footer-class"
/>
```

### Layout Integration

- Must be placed at the bottom of the layout after main content
- Should be outside of main content container
- Works with sticky footer pattern in CSS Grid/Flexbox

## Performance Contract

### Bundle Size

- Lightweight component (< 1KB gzipped)
- No external dependencies
- Minimal CSS footprint

### Rendering

- Static component (no client-side state)
- Server-side rendering compatible
- No layout shift during hydration

## Dynamic Behavior Contract

### Copyright Year

```javascript
// Automatically updates year
const currentYear = new Date().getFullYear();

// Usage in component
<Footer copyrightYear={currentYear} />;
```

### Text Customization

- Support for custom copyright text
- Optional additional messaging
- Flexible text content while maintaining styling

## Testing Contract

### Manual Verification Steps

1. **Visual Check**: Verify footer appears at bottom with correct styling
2. **Text Content**: Confirm copyright year is current year
3. **Responsive Check**: Test footer on different screen sizes
4. **Color Contrast**: Verify text is readable against dark background
5. **Sticky Footer**: Confirm footer stays at bottom even with minimal content
6. **Link Behavior**: Test any links have proper hover states

### Content Validation

- Copyright year should be current year by default
- Site name should default to "GameZone"
- Additional text should be gaming-appropriate
- All text should be properly formatted

### Browser Compatibility

- Chrome 90+: Full support
- Firefox 88+: Full support
- Safari 14+: Full support
- Edge 90+: Full support

No automated testing per constitutional requirements.
