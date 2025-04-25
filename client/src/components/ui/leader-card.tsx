import { Card } from '@/components/ui/card';

interface LeaderCardProps {
  name: string;
  position: string;
  description: string;
  imageUrl: string;
}

export function LeaderCard({ name, position, description, imageUrl }: LeaderCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img 
        src={imageUrl} 
        alt={name} 
        className="w-full h-56 object-cover object-center"
      />
      <div className="p-6">
        <h4 className="font-heading font-bold text-xl mb-1">{name}</h4>
        <p className="text-primary-light font-medium mb-3">{position}</p>
        <p className="text-sm">{description}</p>
      </div>
    </div>
  );
}
