import { useScrollAnimation } from '@/hooks/use-scroll-animation';

interface Stat {
  number: string;
  label: string;
  color: string;
}

interface StatsSectionProps {
  stats: Stat[];
  className?: string;
}

export default function StatsSection({ stats, className = "" }: StatsSectionProps) {
  const ref = useScrollAnimation();

  return (
    <section className={`py-16 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          ref={ref}
          className={`grid grid-cols-2 md:grid-cols-${stats.length > 3 ? '4' : stats.length} gap-8 text-center animate-on-scroll`}
        >
          {stats.map((stat, index) => (
            <div key={index}>
              <div className={`text-4xl md:text-5xl font-bold ${stat.color} mb-2`}>
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
