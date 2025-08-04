import { Play } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

interface TestimonialCardProps {
  name: string;
  position: string;
  location: string;
  image: string;
  description?: string;
  hasVideo?: boolean;
}

export default function TestimonialCard({ 
  name, 
  position, 
  location, 
  image, 
  description,
  hasVideo = true 
}: TestimonialCardProps) {
  const ref = useScrollAnimation();

  return (
    <div 
      ref={ref}
      className="bg-white rounded-xl p-6 shadow-sm animate-on-scroll"
    >
      <div className="relative mb-4">
        <img 
          src={image} 
          alt={`${name} at work`} 
          className="w-full h-40 object-cover rounded-lg"
        />
        {hasVideo && (
          <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center cursor-pointer hover:bg-opacity-40 transition-all">
            <Play className="w-12 h-12 text-white" />
          </div>
        )}
      </div>
      <h3 className="font-semibold text-gray-900 mb-1">{name}</h3>
      <p className="text-blue-600 text-sm mb-2">{position}, {location}</p>
      {description && (
        <p className="text-gray-600 text-sm">{description}</p>
      )}
    </div>
  );
}
