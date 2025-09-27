import GradientButton from './GradientButton';

export default function BlogCard({ id, title, summary, thumbnailUrl, readMoreUrl }) {
  return (
    <article className="blog-card-gradient-border flex flex-row gap-4 p-4 border-0 bg-transparent">
      <img 
        src={thumbnailUrl} 
        alt={`Thumbnail for ${title}`}
        className="w-[150px] h-[150px] object-cover rounded flex-shrink-0"
      />
      <div className="flex-1 flex flex-col gap-1">
        <h3 className="blog-card-title text-sm font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent leading-relaxed">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed flex-1 py-0">
          {summary}
        </p>
        <GradientButton href={readMoreUrl} className="self-start">
          Read More
        </GradientButton>
      </div>
    </article>
  );
}