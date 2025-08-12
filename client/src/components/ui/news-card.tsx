import { Link } from 'wouter';
import { format } from 'date-fns';
import { ArrowRightIcon } from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { cn } from '../../lib/utils';

interface NewsCardSmallProps {
  id: number;
  title: string;
  summary: string;
  imageUrl: string;
  category: string;
  publishedAt: string | Date;
  className?: string;
}

export function NewsCardSmall({
  id,
  title,
  summary,
  imageUrl,
  category,
  publishedAt,
  className,
}: NewsCardSmallProps) {
  const date = publishedAt ? new Date(publishedAt) : null;
  const formattedDate = date && !isNaN(date.getTime()) ? format(date, 'dd MMM yyyy, HH:mm') : '-';
  
  // console.log('publishedAt:', publishedAt);

  return (
    <article className={cn("bg-white rounded-lg shadow-lg overflow-hidden", className)}>
      <img 
        src={imageUrl} 
        alt={title} 
        className="w-full h-40 object-cover"
      />
      <div className="p-4">
        <div className="flex items-center mb-2">
          <Badge className="mr-2 bg-neutral-light text-neutral-dark">{category}</Badge>
          <span className="text-xs text-neutral-dark">{formattedDate}</span>
        </div>
        <h3 className="font-heading font-bold text-lg mb-2 text-primary-dark">{title}</h3>
        <p className="text-sm text-neutral-dark mb-3 line-clamp-2">{summary}</p>
        <Link href={`/berita/${id}`}>
          <a className="text-sm text-secondary font-medium hover:underline">Baca selengkapnya</a>
        </Link>
      </div>
    </article>
  );
}

interface NewsCardFeaturedProps {
  id: number;
  title: string;
  summary: string;
  imageUrl: string;
  category: string;
  publishedAt: string | Date;
  className?: string;
}

export function NewsCardFeatured({
  id,
  title,
  summary,
  imageUrl,
  category,
  publishedAt,
  className,
}: NewsCardFeaturedProps) {
  const date = publishedAt ? new Date(publishedAt) : null;
  const formattedDate = date && !isNaN(date.getTime()) ? format(date, 'dd MMM yyyy, HH:mm') : '-';
  
  // console.log('publishedAt:', publishedAt);

  return (
    <article className={cn("bg-white rounded-lg shadow-lg overflow-hidden mb-8", className)}>
      <img 
        src={imageUrl} 
        alt={title} 
        className="w-full h-64 object-cover"
      />
      <div className="p-6">
        <div className="flex items-center mb-2">
          <Badge className="mr-2 bg-neutral-light text-neutral-dark">{category}</Badge>
          <span className="text-xs text-neutral-dark">{formattedDate}</span>
        </div>
        <h3 className="font-heading font-bold text-2xl mb-3 text-primary-dark">{title}</h3>
        <p className="text-neutral-dark mb-4">{summary}</p>
        <Link href={`/berita/${id}`}>
          <a className="inline-flex items-center text-secondary font-medium hover:underline">
            Baca selengkapnya <ArrowRightIcon className="ml-1 h-4 w-4" />
          </a>
        </Link>
      </div>
    </article>
  );
}
