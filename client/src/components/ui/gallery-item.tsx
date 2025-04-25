import { cn } from '@/lib/utils';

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
        "gallery-item overflow-hidden rounded-lg shadow-md cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      <img 
        src={imageUrl} 
        alt={title} 
        className={cn(
          "w-full h-full object-cover hover:scale-110 transition-transform duration-300",
          aspectRatioClasses[aspectRatio]
        )}
      />
    </div>
  );
}
