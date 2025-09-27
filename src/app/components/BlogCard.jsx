import GradientButton from './GradientButton';

export default function BlogCard({ id, title, summary, thumbnailUrl, readMoreUrl }) {
  return (
    <article className="blog-card-gradient-border blog-card">
      <img 
        src={thumbnailUrl} 
        alt={`Thumbnail for ${title}`}
        className="blog-card-image"
      />
      <div className="blog-card-content">
        <h3 className="blog-card-title">
          {title}
        </h3>
        <p className="blog-card-summary">
          {summary}
        </p>
        <GradientButton href={readMoreUrl} className="blog-card-button">
          Read More
        </GradientButton>
      </div>
    </article>
  );
}