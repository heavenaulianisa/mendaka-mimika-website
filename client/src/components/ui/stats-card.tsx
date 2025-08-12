import { ReactNode } from 'react';
import { 
  Card, 
  CardContent 
} from '../../components/ui/card';
import { cn } from '../../lib/utils';


interface StatCardProps {
  icon: ReactNode;
  title: string;
  value: string;
  iconColor?: string;
  className?: string;
}

export function StatCard({ 
  icon, 
  title, 
  value, 
  iconColor = 'text-primary',
  className 
}: StatCardProps) {
  return (
    <div className={cn("text-center", className)}>
      <div className={cn("text-4xl font-bold mb-2", iconColor)}>
        {icon}
      </div>
      <h3 className="font-heading font-bold text-2xl mb-1">{value}</h3>
      <p className="text-neutral-dark">{title}</p>
    </div>
  );
}

export function DataProgressBar({
  label,
  value,
  bgColor = 'bg-primary',
  showPercentage = true,
}: {
  label: string;
  value: number;
  bgColor?: string;
  showPercentage?: boolean;
}) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span>{label}</span>
        {showPercentage && <span>{value}%</span>}
      </div>
      <div className="w-full bg-neutral rounded-full h-2">
        <div 
          className={cn("rounded-full h-2", bgColor)} 
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
}

export function InfoItem({
  icon,
  title,
  value,
  iconBgColor = 'bg-primary',
}: {
  icon: ReactNode;
  title: string;
  value: string;
  iconBgColor?: string;
}) {
  return (
    <div className="flex items-center p-3 bg-neutral-light rounded-lg">
      <div className={cn("rounded-full p-3 mr-4 text-white", iconBgColor)}>
        {icon}
      </div>
      <div>
        <h4 className="font-bold">{title}</h4>
        <p>{value}</p>
      </div>
    </div>
  );
}
