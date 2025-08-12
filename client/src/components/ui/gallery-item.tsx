import { cn } from '../../lib/utils';

interface GalleryItemProps {
  imageUrl: string;
  title: string;
  aspectRatio?: 'square' | 'portrait' | 'landscape';
  className?: string;
  onClick?: () => void;
}

export function GalleryItem({
  imageUrl,
  title,
  aspectRatio = 'landscape',
  className,
  onClick
}: GalleryItemProps) {
  const aspectRatioClasses = {
    square: 'aspect-square',
    portrait: 'aspect-[2/3]',
    landscape: 'aspect-[4/3]',
  };

  return (
    <div 
      className={cn(
        "gallery-item overflow-hidden rounded-lg shadow-md cursor-pointer bg-white relative group",
        aspectRatioClasses[aspectRatio],
        className
      )}
      onClick={onClick}
    >
      <img 
        src={imageUrl} 
        alt={title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
      />
      
      {/* Title overlay that appears on hover */}
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-end">
        <div className="p-3 w-full transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-white font-medium text-sm line-clamp-2 leading-tight">
            {title}
          </h3>
        </div>
      </div>
    </div>
  );
}
