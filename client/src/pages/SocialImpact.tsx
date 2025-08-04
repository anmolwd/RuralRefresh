import Hero from '@/components/Hero';
import StatsSection from '@/components/StatsSection';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { 
  Users, 
  MapPin, 
  Briefcase, 
  Award, 
  TrendingUp, 
  Heart,
  GraduationCap,
  Building,
  Globe,
  Target,
  Zap,
  Shield
} from 'lucide-react';

export default function SocialImpact() {
  const ref1 = useScrollAnimation();
  const ref2 = useScrollAnimation();
  const ref3 = useScrollAnimation();
  const ref4 = useScrollAnimation();

  const keyStats = [
    { number: "2008", label: "Year Established", color: "text-blue-600" },
    { number: "13", label: "Centers", color: "text-green-600" },
    { number: "25", label: "Clients", color: "text-orange-500" },
    { number: "7", label: "Awards Won", color: "text-purple-600" }
  ];

  const impactAreas = [
    {
      icon: Users,
      title: "Employment Generation",
      metric: "3000+",
      description: "Direct employment opportunities created for rural youth across India",
      details: ["Skilled professionals trained", "Career advancement opportunities", "Stable income generation"]
    },
    {
      icon: MapPin,
      title: "Geographic Reach",
      metric: "9",
      description: "States covered with strategic rural center locations",
      details: ["Pan-India presence", "Remote area accessibility", "Local community integration"]
    },
    {
      icon: Briefcase,
      title: "Process Delivery",
      metric: "45+",
      description: "Business processes successfully delivered to global clients",
      details: ["Multi-domain expertise", "Quality service delivery", "Innovation in rural BPO"]
    },
    {
      icon: Award,
      title: "Recognition",
      metric: "7",
      description: "Awards received for excellence in social entrepreneurship",
      details: ["Industry recognition", "Social impact awards", "Innovation acknowledgments"]
    }
  ];

  const socialOutcomes = [
    {
      icon: GraduationCap,
      title: "Skill Development",
      description: "Comprehensive training programs that transform rural youth into skilled professionals",
      impact: "85% of trainees achieve professional certification within 6 months"
    },
    {
      icon: Heart,
      title: "Women Empowerment",
      description: "Special focus on creating opportunities for rural women in technology and business processes",
      impact: "70% of our workforce consists of women professionals"
    },
    {
      icon: Building,
      title: "Community Development",
      description: "Holistic development of rural communities through infrastructure and economic activity",
      impact: "Average 40% increase in local economic activity around our centers"
    },
    {
      icon: Shield,
      title: "Migration Prevention",
      description: "Reducing rural-to-urban migration by creating local employment opportunities",
      impact: "95% of employees choose to stay in their home regions"
    }
  ];

  return (
    <div>
      <Hero 
        title="Social Impact"
        subtitle="Transforming Rural India Through Employment"
        description="Measuring our success not just in business terms, but in the lives transformed and communities empowered"
        backgroundImage="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
      />

      <StatsSection stats={keyStats} className="bg-gray-50" />

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref1} className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Social Mission</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              RuralShores is more than a business - it's a movement to create sustainable employment opportunities that transform rural communities while delivering world-class services to global clients.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center">
              <Globe className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-4">Global Reach, Local Impact</h3>
              <p className="text-gray-600">
                Connecting rural India to global opportunities while preserving local culture and community values.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 text-center">
              <Target className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-4">Sustainable Development</h3>
              <p className="text-gray-600">
                Creating long-term economic opportunities that support environmental conservation and social progress.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-8 text-center">
              <Zap className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-4">Innovation in Inclusion</h3>
              <p className="text-gray-600">
                Pioneering new models of inclusive business that create value for all stakeholders in the ecosystem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref2} className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Key Impact Areas</h2>
            <p className="text-xl text-gray-600">
              Measuring our success across multiple dimensions of social and economic development
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactAreas.map((area, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <area.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">{area.metric}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{area.title}</h3>
                  <p className="text-gray-600 text-sm">{area.description}</p>
                </div>
                
                <div className="space-y-2">
                  {area.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-600 text-sm">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Outcomes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref3} className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Measurable Social Outcomes</h2>
            <p className="text-xl text-gray-600">
              Real impact backed by data and community feedback
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {socialOutcomes.map((outcome, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <outcome.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{outcome.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{outcome.description}</p>
                    <div className="bg-blue-50 rounded-lg p-4">
                      <p className="text-blue-800 font-medium text-sm">{outcome.impact}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref4} className="text-center animate-on-scroll">
            <h2 className="text-4xl font-bold text-white mb-8">Our Vision for 2030</h2>
            <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto">
              Scaling our impact to transform rural employment landscape across India
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white bg-opacity-10 rounded-xl p-8 backdrop-blur-sm">
                <div className="text-4xl font-bold text-white mb-2">10,000</div>
                <div className="text-blue-100 font-medium mb-3">Rural Youth Employed</div>
                <p className="text-blue-200 text-sm">Direct employment creation target</p>
              </div>
              
              <div className="bg-white bg-opacity-10 rounded-xl p-8 backdrop-blur-sm">
                <div className="text-4xl font-bold text-white mb-2">50</div>
                <div className="text-blue-100 font-medium mb-3">Rural Districts</div>
                <p className="text-blue-200 text-sm">Geographic expansion footprint</p>
              </div>
              
              <div className="bg-white bg-opacity-10 rounded-xl p-8 backdrop-blur-sm">
                <div className="text-4xl font-bold text-white mb-2">15</div>
                <div className="text-blue-100 font-medium mb-3">States Coverage</div>
                <p className="text-blue-200 text-sm">Pan-India presence goal</p>
              </div>
            </div>

            <div className="mt-12 bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">United Nations SDG Alignment</h3>
              <p className="text-gray-600 mb-6">
                Our work directly contributes to multiple UN Sustainable Development Goals
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl mb-2">🎯</div>
                  <p className="text-sm font-medium text-gray-900">SDG 1: No Poverty</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl mb-2">🎓</div>
                  <p className="text-sm font-medium text-gray-900">SDG 4: Quality Education</p>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl mb-2">⚖️</div>
                  <p className="text-sm font-medium text-gray-900">SDG 5: Gender Equality</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl mb-2">💼</div>
                  <p className="text-sm font-medium text-gray-900">SDG 8: Decent Work</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
