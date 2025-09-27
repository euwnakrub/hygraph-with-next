# Data Model: Blog List Template

**Date**: 2025-09-27  
**Feature**: Blog List Template  
**Branch**: 002-blog-list-template

## Core Entities

### BlogPost

Represents a complete blog article with all metadata and content.

**Fields**:

- `id`: Unique identifier (string|number)
- `title`: Article headline (string, max length determined by UI wrapping)
- `summary`: Brief content excerpt (string, max 150 characters before truncation)
- `content`: Full article content (string, not used in preview)
- `thumbnailUrl`: Featured image URL (string, optional - defaults to fallback)
- `publishedDate`: Publication timestamp (string|Date)
- `slug`: URL-friendly identifier for navigation (string)

**Validation Rules**:

- `title`: Required, non-empty string
- `summary`: Required, will be truncated to 150 chars with ellipsis if longer
- `id` and `slug`: Required, must be unique within the blog post collection
- `thumbnailUrl`: Optional, falls back to https://placehold.co/150x150 when missing

**State Transitions**: N/A (static data for this implementation)

### BlogPreview

Derived view of BlogPost optimized for homepage display.

**Fields**:

- `id`: Inherited from BlogPost
- `title`: Inherited from BlogPost (will wrap to multiple lines if long)
- `summary`: Truncated version of BlogPost.summary (150 char max + ellipsis)
- `thumbnailUrl`: BlogPost.thumbnailUrl or fallback placeholder
- `readMoreUrl`: Navigation target (derived from BlogPost.slug)

**Relationships**:

- One-to-one mapping from BlogPost
- BlogPreview is a computed/derived entity, not stored separately

## Data Structure (Implementation)

### Dummy Data Array

Local state structure for homepage component:

```javascript
const blogPosts = [
  {
    id: 1,
    title: "Building Modern Web Applications with Next.js",
    summary:
      "Explore the latest features and best practices for creating fast, scalable web applications using Next.js 15 and React 19.",
    thumbnailUrl: null, // Will fallback to placeholder
    slug: "building-modern-web-applications-nextjs",
    publishedDate: "2025-09-25",
  },
  {
    id: 2,
    title: "Mastering Tailwind CSS for Component Design",
    summary:
      "Learn how to leverage Tailwind CSS 4's utility-first approach to build maintainable and responsive user interface components.",
    thumbnailUrl: null, // Will fallback to placeholder
    slug: "mastering-tailwind-css-component-design",
    publishedDate: "2025-09-20",
  },
  {
    id: 3,
    title: "React 19 New Features and Migration Guide",
    summary:
      "Discover the exciting new capabilities in React 19 and learn how to migrate your existing applications to take advantage of them.",
    thumbnailUrl: null, // Will fallback to placeholder
    slug: "react-19-features-migration-guide",
    publishedDate: "2025-09-15",
  },
];
```

### Props Interface for BlogCard Component

```javascript
// BlogCard expected props
{
  id: number|string,
  title: string,
  summary: string, // Pre-truncated to 150 chars
  thumbnailUrl: string, // Already resolved with fallback
  readMoreUrl: string // Pre-computed navigation URL
}
```

## Data Flow

1. **Homepage Component**: Maintains `blogPosts` array in local state
2. **Data Processing**: Maps raw blog posts to BlogPreview format
3. **Fallback Handling**: Applies https://placehold.co/150x150 for missing thumbnails
4. **Summary Truncation**: Ensures summaries don't exceed 150 characters
5. **BlogCard Rendering**: Passes processed data as props to BlogCard components

## Future Extensibility

### Easy Migration Path

The current dummy data structure matches typical CMS/API response formats:

- Adding real data source requires only changing the data fetching mechanism
- BlogCard component interface remains stable
- No structural changes needed for external data integration

### Scalability Considerations

- Component design supports any number of blog posts (currently limited to 3 for homepage)
- Data structure can accommodate additional metadata without breaking existing code
- Pagination, filtering, and sorting can be added without component changes
