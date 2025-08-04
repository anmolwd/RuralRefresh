import Hero from '@/components/Hero';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Button } from '@/components/ui/button';
import { Building, Users, TrendingUp, Award } from 'lucide-react';

export default function Clients() {
  const ref1 = useScrollAnimation();
  const ref2 = useScrollAnimation();

  return (
    <div>
      <Hero 
        title="Our Clients"
        subtitle="Trusted by Leading Global Organizations"
        description="Partnering with industry leaders to deliver exceptional business process solutions while creating positive social impact"
        backgroundImage="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref1} className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Client Portfolio</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We serve a diverse range of clients across industries, from Fortune 500 companies to innovative startups, all united by their commitment to quality and social responsibility.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-16">
            {Array.from({ length: 25 }, (_, i) => (
              <div key={i} className="bg-gray-50 rounded-lg p-6 flex items-center justify-center h-24 hover:shadow-md transition-shadow border border-gray-200">
                <span className="text-gray-500 font-bold text-sm">CLIENT {i + 1}</span>
              </div>
            ))}
          </div>

          <div ref={ref2} className="text-center animate-on-scroll">
            <p className="text-lg text-gray-600 mb-6">
              From Proof of Concept to complete ramp-up in very short time - that's the proof of confidence our clients have in us.
            </p>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg">
              Become Our Partner
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}