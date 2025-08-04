import { LucideIcon } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  iconColor?: string;
}

export default function ServiceCard({ 
  icon: Icon, 
  title, 
  description, 
  iconColor = "text-blue-600" 
}: ServiceCardProps) {
  const ref = useScrollAnimation();

  return (
    <div 
      ref={ref}
      className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow animate-on-scroll"
    >
      <div className={`w-16 h-16 bg-opacity-10 rounded-lg flex items-center justify-center mb-6 ${iconColor.includes('blue') ? 'bg-blue-100' : iconColor.includes('green') ? 'bg-green-100' : iconColor.includes('orange') ? 'bg-orange-100' : 'bg-gray-100'}`}>
        <Icon className={`w-8 h-8 ${iconColor}`} />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-4">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}
