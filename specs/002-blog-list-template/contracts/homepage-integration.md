# Homepage Integration Contract

**Component**: Homepage with Blog List  
**File**: `src/app/page.jsx`  
**Type**: React Functional Component Page  
**Date**: 2025-09-27

## Integration Requirements

### State Management

```javascript
// Local state structure
const [blogPosts, setBlogPosts] = useState([
  // Array of 3 blog post objects with dummy data
  // Each object missing thumbnailUrl to trigger fallback
]);
```

### Data Processing Logic

```javascript
// Transform raw data to BlogCard props
const processedBlogs = blogPosts.map((post) => ({
  id: post.id,
  title: post.title,
  summary: truncateSummary(post.summary, 150),
  thumbnailUrl: post.thumbnailUrl || "https://placehold.co/150x150",
  readMoreUrl: `/blog/${post.slug}`,
}));
```

### Rendering Structure

```jsx
// Homepage layout integration
<main>
  {/* Existing homepage content */}

  <section className="blog-list-section">
    <h2>Latest Blog Posts</h2>
    <div className="blog-list-container">
      {processedBlogs.map((blog) => (
        <BlogCard key={blog.id} {...blog} />
      ))}
    </div>
  </section>

  {/* Other homepage content */}
</main>
```

## Functional Requirements Mapping

| Requirement                                          | Implementation                          |
| ---------------------------------------------------- | --------------------------------------- |
| FR-001: Display exactly 3 blog previews              | `blogPosts` array limited to 3 items    |
| FR-002: Include title, summary, thumbnail, read more | BlogCard props interface                |
| FR-003: Horizontal layout, thumbnail left            | BlogCard component styling              |
| FR-004: No card styling/backgrounds                  | BlogCard CSS classes                    |
| FR-005: Blue/indigo theme colors                     | Title and button styling                |
| FR-006: Read more navigation                         | `readMoreUrl` prop with Next.js routing |
| FR-007: Clean, content-focused layout                | Minimal styling approach                |
| FR-008: Default placeholder for missing images       | Fallback URL logic                      |
| FR-009: 150-character summary truncation             | `truncateSummary` utility function      |
| FR-010: Multi-line title wrapping                    | CSS text wrapping rules                 |

## Helper Functions

### Summary Truncation

```javascript
function truncateSummary(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + "...";
}
```

### Navigation Handling

```javascript
// Using Next.js Link component for client-side navigation
import Link from "next/link";

// In BlogCard component
<Link href={readMoreUrl}>
  <button className="blog-card-button">Read More</button>
</Link>;
```

## CSS Integration

### Section Layout

```css
.blog-list-section {
  @apply py-12 px-4 max-w-4xl mx-auto;
}

.blog-list-container {
  @apply space-y-8 mt-8;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .blog-card-container {
    @apply flex-col gap-4;
  }
  .blog-card-thumbnail {
    @apply w-full h-48 object-cover;
  }
}
```

## Performance Considerations

### Static Data

- No API calls or external data fetching
- Dummy data loaded in component initialization
- No loading states or error handling needed

### Image Optimization

- Using external placeholder service (placehold.co)
- No local image processing required
- Consistent 150x150 sizing for layout stability

## Accessibility Integration

### Page Structure

- Proper heading hierarchy with blog section title
- Semantic sectioning with `<section>` element
- List semantics for blog post collection

### Navigation

- Client-side routing for read more actions
- Keyboard accessible interactive elements
- Focus management for navigation

## Manual Verification Checklist

1. **Layout**: 3 blog previews display in vertical stack
2. **Responsive**: Horizontal layout on desktop, stacked on mobile
3. **Thumbnails**: All show placeholder image (150x150)
4. **Text**: Titles wrap, summaries truncated at 150 chars
5. **Colors**: Blue/indigo theme visible in titles and buttons
6. **Navigation**: Read more buttons link to `/blog/{slug}` routes
7. **Styling**: No card backgrounds or elevated surfaces
8. **Integration**: Fits naturally within existing homepage layout
