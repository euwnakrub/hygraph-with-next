'use client'

import { useState } from 'react'
import PostCard from '../components/PostCard'

export default function HomePage() {
  // dummy blog post data
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "10 Overpowered Elden Ring Builds",
      summary: "Discover some of the most powerful and unique character builds in Elden Ring that can help you dominate your enemies and explore the Lands Between with ease.",
      thumbnailUrl: 'https://placehold.co/150x150',
      readMoreUrl: '/blog/some-slug'
    },
  ])

  return (
    <div className="homepage-container">
      <h1 className="homepage-title">
        Welcome.
      </h1>
      <p className="homepage-description">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nulla delectus, illum maiores unde nihil iste facilis accusamus quibusdam voluptates reiciendis aliquam libero amet blanditiis porro ullam explicabo error? Deleniti impedit laudantium dolores autem eius incidunt modi eveniet aliquam possimus assumenda voluptatum veniam, sapiente nulla magnam quidem atque pariatur quo excepturi cupiditate.
      </p>
      
      <section className="homepage-blog-section">
        <div className="homepage-blog-container">
          {posts.map(post => (
            <PostCard
              key={post.id}
              {...post}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
