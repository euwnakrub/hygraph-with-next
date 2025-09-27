# BlogCard Component Contract

**Component**: `BlogCard`  
**File**: `src/app/components/BlogCard.jsx`  
**Type**: React Functional Component  
**Date**: 2025-09-27

## Props Interface

```javascript
BlogCard({
  id, // string|number - Unique identifier for the blog post
  title, // string - Blog post title (will wrap to multiple lines if long)
  summary, // string - Content summary (max 150 chars, truncated with ellipsis)
  thumbnailUrl, // string - Image URL (fallback applied by parent)
  readMoreUrl, // string - Navigation target for read more action
});
```

## Prop Validation

| Prop           | Type           | Required | Validation                              |
| -------------- | -------------- | -------- | --------------------------------------- |
| `id`           | string\|number | Yes      | Must be unique, non-empty               |
| `title`        | string         | Yes      | Non-empty string, handles wrapping      |
| `summary`      | string         | Yes      | Max 150 chars (pre-truncated by parent) |
| `thumbnailUrl` | string         | Yes      | Valid URL (fallback resolved by parent) |
| `readMoreUrl`  | string         | Yes      | Valid URL/path for navigation           |

## Rendering Behavior

### Layout Structure

```
<article> (horizontal flexbox container)
  <img> (left-aligned thumbnail, 150x150)
  <div> (content container)
    <h3> (title with blue/indigo accent)
    <p> (summary text)
    <button> (read more with blue/indigo background)
```

### Styling Requirements

- **Layout**: Horizontal flexbox with thumbnail on left
- **No Background**: No card styling, background colors, or elevated surfaces
- **Theme Colors**: Blue/indigo colors for title accent and button background
- **Responsive**: Mobile-first design with appropriate breakpoints
- **Typography**: Clean, content-focused text hierarchy

### Interaction Behavior

- **Read More Click**: Navigate to `readMoreUrl` (client-side routing)
- **Accessibility**: Semantic HTML with proper link structure
- **Hover States**: Subtle visual feedback on interactive elements

## CSS Classes (Tailwind)

### Container

```css
/* Article wrapper */
.blog-card-container {
  @apply flex flex-row gap-4 p-4 border-0 bg-transparent;
}
```

### Thumbnail

```css
/* Image styling */
.blog-card-thumbnail {
  @apply w-[150px] h-[150px] object-cover rounded flex-shrink-0;
}
```

### Content Area

```css
/* Text content container */
.blog-card-content {
  @apply flex-1 flex flex-col gap-3;
}

/* Title styling */
.blog-card-title {
  @apply text-xl font-semibold text-blue-700 leading-relaxed;
}

/* Summary styling */
.blog-card-summary {
  @apply text-gray-600 leading-relaxed flex-1;
}

/* Button styling */
.blog-card-button {
  @apply bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors self-start;
}
```

## Error Handling

### Invalid Props

- **Missing required props**: Component should not render or show error boundary
- **Empty strings**: Graceful degradation with placeholder content where appropriate
- **Invalid URLs**: Let browser handle invalid URLs naturally

### Image Loading

- **Failed image load**: Relies on parent to provide valid fallback URL
- **Slow loading**: No special loading states needed for dummy data scenario

## Accessibility

### Semantic HTML

- Use `<article>` for semantic blog post preview container
- Use `<h3>` for hierarchical title structure
- Use `<button>` or proper `<a>` for read more action

### Screen Reader Support

- Descriptive alt text for thumbnail images
- Clear button/link text for read more actions
- Logical reading order for content elements

## Testing Considerations

Per constitution: NO TESTING - Manual verification only

### Manual Verification Points

1. Renders with all required props
2. Layout displays thumbnail on left, content on right
3. Long titles wrap to multiple lines
4. Blue/indigo theme colors applied correctly
5. Read more button navigates properly
6. Responsive behavior on mobile/desktop
7. No background styling or card appearance
