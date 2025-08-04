import Hero from '@/components/Hero';
import StatsSection from '@/components/StatsSection';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Button } from '@/components/ui/button';
import { 
  Building, 
  Users, 
  TrendingUp, 
  Award, 
  MapPin, 
  Heart,
  Target,
  Globe,
  Shield,
  Zap
} from 'lucide-react';

export default function Home() {
  const ref1 = useScrollAnimation();
  const ref2 = useScrollAnimation();
  const ref3 = useScrollAnimation();
  const ref4 = useScrollAnimation();

  const stats = [
    { number: "2008", label: "Year Established", color: "text-blue-600" },
    { number: "13", label: "Centers", color: "text-green-600" },
    { number: "25", label: "Clients", color: "text-orange-500" },
    { number: "7", label: "Awards Won", color: "text-purple-600" }
  ];

  const services = [
    {
      icon: Building,
      title: "Data Entry & Processing",
      description: "High-volume data entry, digitization, and processing services with 99.9% accuracy"
    },
    {
      icon: Users,
      title: "Customer Support",
      description: "24/7 multilingual customer service and technical support solutions"
    },
    {
      icon: TrendingUp,
      title: "Finance & Accounting",
      description: "Bookkeeping, invoice processing, and financial data management"
    },
    {
      icon: Target,
      title: "Digital Marketing",
      description: "SEO, content creation, and social media management services"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "ISO certified processes ensuring consistent high-quality delivery"
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Serving clients across multiple countries and time zones"
    },
    {
      icon: Heart,
      title: "Social Impact",
      description: "Creating employment opportunities in rural communities"
    },
    {
      icon: Zap,
      title: "Rapid Scaling",
      description: "Quick deployment and scaling capabilities for growing businesses"
    }
  ];

  return (
    <div>
      <Hero 
        title="RuralShores"
        subtitle="Creating Jobs in Villages, Not Moving Villages to Jobs"
        description="Transforming rural India through sustainable employment opportunities while delivering world-class business process services to global clients"
        backgroundImage="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
        showCTA={true}
      />

      <StatsSection stats={stats} className="bg-gray-50" />

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref1} className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              RuralShores is a pioneering social enterprise that bridges the gap between rural talent and global opportunities. We create sustainable employment in rural areas while delivering exceptional business process services to corporations worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div ref={ref2} className="animate-on-scroll">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Empowering Rural Communities</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Since 2008, we have been dedicated to creating meaningful employment opportunities in rural India. Our approach prevents migration to cities by bringing technology-enabled jobs directly to villages, preserving community bonds while enabling economic growth.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-600">3000+ rural youth employed</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-600">9 states across India</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-600">25+ global corporate partners</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-blue-50 rounded-lg p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">5%</div>
                    <div className="text-sm text-gray-600">Average Attrition Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">70%</div>
                    <div className="text-sm text-gray-600">Women Employees</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-500 mb-2">40%</div>
                    <div className="text-sm text-gray-600">Cost Savings</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-2">99.5%</div>
                    <div className="text-sm text-gray-600">Quality Score</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref3} className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">
              Comprehensive business process solutions delivered from rural India
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg">
              Explore All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref4} className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose RuralShores?</h2>
            <p className="text-xl text-gray-600">
              Unique advantages that create value for businesses and communities
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Make an Impact?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Partner with RuralShores to achieve your business objectives while creating positive social impact in rural communities.
          </p>
          <div className="space-x-4">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg">
              Start Partnership
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 text-lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}