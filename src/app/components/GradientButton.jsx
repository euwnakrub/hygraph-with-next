import Link from 'next/link';

export default function GradientButton({ href, children, className = '' }) {
  const ChevronRight = () => (
    <svg 
      className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth={2} 
        d="M9 5l7 7-7 7" 
      />
    </svg>
  );

  return (
    <Link 
      href={href}
      className={`
        group
        inline-flex 
        items-center 
        bg-gradient-to-r 
        from-blue-600 
        to-indigo-600 
        hover:from-blue-700 
        hover:to-indigo-700 
        text-white 
        px-4 
        py-2 
        rounded-lg 
        text-sm 
        font-medium 
        transition-all 
        duration-300 
        shadow-md 
        hover:shadow-lg 
        transform 
        hover:-translate-y-0.5
        no-underline
        ${className}
      `}
    >
      {children}
      <ChevronRight />
    </Link>
  );
}