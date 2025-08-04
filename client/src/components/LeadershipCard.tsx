import { useScrollAnimation } from '@/hooks/use-scroll-animation';

interface LeadershipCardProps {
  name: string;
  position: string;
  image: string;
  bio: string;
}

export default function LeadershipCard({ name, position, image, bio }: LeadershipCardProps) {
  const ref = useScrollAnimation();

  return (
    <div 
      ref={ref}
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 animate-on-scroll"
    >
      <img 
        src={image} 
        alt={name} 
        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
      />
      <h3 className="text-xl font-bold text-gray-900 text-center mb-2">{name}</h3>
      <p className="text-blue-600 text-center mb-4 font-medium">{position}</p>
      <p className="text-gray-600 text-sm leading-relaxed">{bio}</p>
    </div>
  );
}
