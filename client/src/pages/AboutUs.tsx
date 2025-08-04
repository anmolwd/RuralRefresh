import Hero from '@/components/Hero';
import StatsSection from '@/components/StatsSection';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Building, Users, TrendingUp, Award, Target, Globe, Heart } from 'lucide-react';

export default function AboutUs() {
  const ref1 = useScrollAnimation();
  const ref2 = useScrollAnimation();
  const ref3 = useScrollAnimation();

  const stats = [
    { number: "2008", label: "Year Established", color: "text-blue-600" },
    { number: "13", label: "Centers", color: "text-green-600" },
    { number: "25", label: "Clients", color: "text-orange-500" },
    { number: "7", label: "Awards Won", color: "text-purple-600" }
  ];

  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "Committed to delivering exceptional quality in every service we provide"
    },
    {
      icon: Heart,
      title: "Impact",
      description: "Creating meaningful change in rural communities through sustainable employment"
    },
    {
      icon: Globe,
      title: "Innovation",
      description: "Pioneering new approaches to inclusive business and rural development"
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Building strong partnerships with clients, communities, and stakeholders"
    }
  ];

  return (
    <div>
      <Hero 
        title="About RuralShores"
        subtitle="Transforming Rural India Through Employment"
        description="Since 2008, we have been pioneering the concept of bringing jobs to villages rather than forcing rural migration to cities"
        backgroundImage="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
      />

      <StatsSection stats={stats} className="bg-gray-50" />

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref1} className="animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Our Story</h2>
            <div className="max-w-4xl mx-auto text-lg text-gray-600 leading-relaxed space-y-6">
              <p>
                RuralShores was founded in 2008 with a simple yet powerful vision: to create employment opportunities in rural areas rather than forcing people to migrate to cities. Our founder, Murali Vullaganti, recognized the untapped potential of rural India and the opportunity to bridge the gap between global business needs and local talent.
              </p>
              <p>
                What started as an innovative idea has now grown into a thriving social enterprise that serves 25+ global clients while providing employment to thousands of rural youth across 13 centers in 9 states. Our journey has been marked by recognition, awards, and most importantly, the transformation of countless lives and communities.
              </p>
              <p>
                During the COVID-19 pandemic, when many businesses struggled, RuralShores demonstrated remarkable resilience. Our distributed rural model proved to be an advantage, allowing us to maintain operations and even expand our services while supporting our communities during challenging times.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div ref={ref2} className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 animate-on-scroll">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To create sustainable employment opportunities in rural India by leveraging technology and global business partnerships, enabling rural communities to thrive economically while preserving their cultural heritage and social fabric.
              </p>
            </div>

            <div ref={ref2} className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 animate-on-scroll">
              <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the leading catalyst for rural transformation in India, creating a model that demonstrates how inclusive business practices can drive economic growth while generating positive social impact for communities across the nation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref3} className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COVID Response */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-4xl font-bold mb-8">Our COVID-19 Response</h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-orange-100 mb-8 leading-relaxed">
                When the pandemic hit, RuralShores stepped up to support our communities and employees. Our rural model proved resilient, allowing us to maintain operations while providing crucial support during unprecedented times.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
                  <div className="text-3xl font-bold mb-2">100%</div>
                  <div className="text-orange-100 font-medium">Job Security</div>
                  <p className="text-orange-200 text-sm mt-2">No employee layoffs during pandemic</p>
                </div>
                
                <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
                  <div className="text-3xl font-bold mb-2">1000+</div>
                  <div className="text-orange-100 font-medium">Families Supported</div>
                  <p className="text-orange-200 text-sm mt-2">Healthcare and financial assistance</p>
                </div>
                
                <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
                  <div className="text-3xl font-bold mb-2">24/7</div>
                  <div className="text-orange-100 font-medium">Operations</div>
                  <p className="text-orange-200 text-sm mt-2">Uninterrupted service delivery</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}