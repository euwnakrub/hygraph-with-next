'use client';

import { useState } from 'react';
import BlogCard from './components/BlogCard';

export default function HomePage() {
  const [blogPosts, setBlogPosts] = useState([
    {
      id: 1,
      title: "Building Modern Web Applications with Next.js",
      summary: "Explore the latest features and best practices for creating fast, scalable web applications using Next.js 15 and React 19.",
    },
  ]);

  // Process blog data for BlogCard components
  const processedBlogs = blogPosts.map(post => ({
    id: post.id,
    title: post.title,
    summary: post.summary.substring(0, 150).trim() + '...',
    thumbnailUrl: post.thumbnailUrl || 'https://placehold.co/150x150',
    readMoreUrl: `/blog/${post.slug}`
  }));

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Welcome.
      </h1>
      <p className="text-gray-600 text-lg">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nulla delectus, illum maiores unde nihil iste facilis accusamus quibusdam voluptates reiciendis aliquam libero amet blanditiis porro ullam explicabo error? Deleniti impedit laudantium dolores autem eius incidunt modi eveniet aliquam possimus assumenda voluptatum veniam, sapiente nulla magnam quidem atque pariatur quo excepturi cupiditate.
      </p>
      
      <section className="blog-list-section pb-8 mx-auto">
        <div className="blog-list-container space-y-8">
          {processedBlogs.map(blog => (
            <BlogCard
              key={blog.id}
              {...blog}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
