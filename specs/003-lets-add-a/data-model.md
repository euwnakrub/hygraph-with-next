# Data Model: Blog Details Page

**Feature**: Blog Details Page  
**Date**: September 27, 2025  
**Source**: Feature specification requirements

## Entities

### Blog Post

**Purpose**: Represents individual blog content displayed on the details page

**Fields**:

- `id` (string): Unique identifier for the blog post
- `title` (string): Blog post title, displayed as main heading
- `content` (string): Main blog post content/body text
- `author` (string): Author name for attribution
- `publishedDate` (string): Publication date in readable format
- `slug` (string): URL-friendly identifier matching route parameter
- `excerpt` (string): Short description/summary of the post
- `tags` (array of strings): Optional categorization tags

**Validation Rules**:

- `title`: Required, non-empty string
- `content`: Required, non-empty string
- `author`: Required, non-empty string
- `slug`: Required, matches URL parameter pattern
- `publishedDate`: Required, human-readable date format

**State Transitions**: N/A (static dummy data)

## Dummy Data Structure

```javascript
const dummyBlogPost = {
  id: "1",
  title: "Getting Started with Next.js and Tailwind CSS",
  content: `
    Next.js and Tailwind CSS make an excellent combination for building modern web applications. 
    This comprehensive guide will walk you through setting up a new project and implementing 
    best practices for scalable development.
    
    ## Why Next.js?
    
    Next.js provides a robust framework for React applications with built-in optimization,
    routing, and deployment features. The App Router architecture introduced in Next.js 13+
    offers improved performance and developer experience.
    
    ## Tailwind CSS Benefits
    
    Tailwind CSS enables rapid UI development with utility-first classes while maintaining
    design consistency across your application. The latest version includes powerful features
    like the @theme directive for better customization.
    
    ## Getting Started
    
    1. Create a new Next.js project
    2. Install and configure Tailwind CSS
    3. Set up your development environment
    4. Build your first components
    
    This combination provides everything you need for modern web development.
  `,
  author: "Jane Developer",
  publishedDate: "September 25, 2025",
  slug: "getting-started-nextjs-tailwind",
  excerpt:
    "Learn how to combine Next.js and Tailwind CSS for building modern web applications with this comprehensive guide.",
  tags: ["Next.js", "Tailwind CSS", "React", "Web Development"],
};
```

## Relationships

None - Single entity model for dummy content display.

## Data Flow

1. User navigates to `/blog/[slug]` route
2. Next.js extracts `slug` parameter from URL
3. Component loads dummy blog data (static object)
4. Content rendered with extracted slug for validation/display
5. No external data fetching or state management required
