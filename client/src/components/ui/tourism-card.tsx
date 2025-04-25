import { Link } from 'wouter';
import { MapPin, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface TourismCardProps {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  category: string;
  location: string;
  isPopular?: boolean;
  className?: string;
}

export function TourismCard({
  id,
  name,
  description,
  imageUrl,
  category,
  location,
  isPopular = false,
  className,
}: TourismCardProps) {
  return (
    <div className={cn(
      "bg-white rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:shadow-xl hover:-translate-y-1",
      className
    )}>
      <img 
        src={imageUrl} 
        alt={name} 
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-heading font-bold text-xl text-primary-dark">{name}</h3>
          {isPopular ? (
            <Badge className="bg-accent-light">Populer</Badge>
          ) : (
            <Badge className={category === 'Budaya' ? 'bg-secondary-light' : 'bg-primary-light'}>
              {category}
            </Badge>
          )}
        </div>
        <p className="text-sm mb-4">{description}</p>
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <MapPin className="h-4 w-4 text-accent mr-1" />
            <span className="text-xs">{location}</span>
          </div>
          <Link href={`/tourism/${id}`}>
            <a className="text-secondary font-medium text-sm hover:text-secondary-dark flex items-center">
              Detail <ChevronRight className="h-3 w-3 ml-1" />
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
}
