export default function BlogDetailsPage({ params }) {
  

  // Dummy recent blog posts for sidebar
  const recentPosts = [
    { id: 2, title: "Building Responsive Layouts with CSS Grid", slug: "css-grid-layouts" },
    { id: 3, title: "State Management in React Applications", slug: "react-state-management" },
    { id: 4, title: "Optimizing Web Performance with Next.js", slug: "nextjs-performance" },
    { id: 5, title: "Creating Custom Hooks in React", slug: "custom-react-hooks" },
    { id: 6, title: "Advanced TypeScript Patterns", slug: "typescript-patterns" },
    { id: 7, title: "Modern CSS Techniques and Best Practices", slug: "modern-css-techniques" }
  ];

  return (
    <div className="blog-details-container">
      <div className="blog-details-grid">

        <article className="blog-main-content">
          <h1 className="blog-title">Post title</h1>
          <div className="blog-meta">
            <p>By author</p>
            <p>Published: date</p>
          </div>
          <div className="blog-excerpt">
            <p>post summary</p>
          </div>
          <div className="blog-content">
            
          </div>
        </article>

        {/* Sidebar - right side */}
        <div className="blog-sidebar">
          <div className="sidebar-card">
            <h3 className="sidebar-title">Other Recent Posts</h3>
            <div className="sidebar-links">
              {recentPosts.map((post) => (
                <a
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="sidebar-link"
                >
                  {post.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}