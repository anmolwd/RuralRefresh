import Hero from '@/components/Hero';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { 
  Building, 
  Users, 
  TrendingUp, 
  Trophy, 
  DollarSign, 
  Heart,
  GraduationCap,
  PiggyBank,
  Home,
  Leaf,
  Sparkles
} from 'lucide-react';

export default function WhyRuralShores() {
  const ref1 = useScrollAnimation();
  const ref2 = useScrollAnimation();
  const ref3 = useScrollAnimation();

  const corporateAdvantages = [
    {
      icon: Users,
      title: "Access to Untapped Talent",
      description: "Abundant and dedicated talent pool in rural India with strong work ethic and commitment"
    },
    {
      icon: TrendingUp,
      title: "Very Low Attrition",
      description: "Stable workforce with significantly lower turnover rates compared to urban centers"
    },
    {
      icon: Trophy,
      title: "Quality Delivery",
      description: "Superior output quality due to longer knowledge retention and focused work environment"
    },
    {
      icon: DollarSign,
      title: "Cost Effectiveness",
      description: "Competitive pricing compared to city-based service providers without compromising quality"
    },
    {
      icon: Heart,
      title: "CSR Objectives",
      description: "Meet Corporate Social Responsibility goals through meaningful community impact"
    }
  ];

  const ruralBenefits = [
    {
      icon: GraduationCap,
      title: "Skilling & Employment",
      description: "Creation of sustainable employment opportunities in rural India with comprehensive training"
    },
    {
      icon: PiggyBank,
      title: "Family Earnings",
      description: "Significant addition to family income and savings, improving overall quality of life"
    },
    {
      icon: Sparkles,
      title: "Women Empowerment",
      description: "Economic empowerment of rural women through professional opportunities and skill development"
    },
    {
      icon: Home,
      title: "Community Development",
      description: "Holistic development of rural communities through employment generation and infrastructure"
    },
    {
      icon: Building,
      title: "Prevent Migration",
      description: "Help decongest cities by creating local employment opportunities in rural areas"
    },
    {
      icon: Leaf,
      title: "Ecosystem Conservation",
      description: "Preserve rural ecosystem and traditional values while enabling modern employment"
    }
  ];

  return (
    <div>
      <Hero 
        title="Why RuralShores?"
        subtitle="Creating Mutual Value for Corporates and Rural Communities"
        description="Discover the unique advantages of partnering with RuralShores for sustainable business growth and meaningful social impact"
        backgroundImage="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref1} className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">A Win-Win Partnership Model</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              RuralShores creates unique value propositions that benefit both corporate partners and rural communities, establishing sustainable partnerships for long-term success.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            {/* Advantages to Corporates */}
            <div ref={ref2} className="animate-on-scroll">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 h-full">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center">
                    <Building className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Advantages to Corporates</h3>
                    <p className="text-blue-700">Strategic business benefits</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {corporateAdvantages.map((advantage, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <advantage.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">{advantage.title}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{advantage.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Benefits to Rural India */}
            <div ref={ref2} className="animate-on-scroll">
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 h-full">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center">
                    <Leaf className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Benefits to Rural India</h3>
                    <p className="text-green-700">Community transformation impact</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {ruralBenefits.map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <benefit.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">{benefit.title}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Success Metrics */}
          <div ref={ref3} className="animate-on-scroll">
            <div className="bg-gray-50 rounded-xl p-8 lg:p-12">
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Proven Results & Impact</h3>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">5%</div>
                  <div className="text-gray-600 font-medium">Average Attrition Rate</div>
                  <p className="text-xs text-gray-500 mt-1">vs 25-30% industry average</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="text-3xl font-bold text-green-600 mb-2">3000+</div>
                  <div className="text-gray-600 font-medium">Lives Transformed</div>
                  <p className="text-xs text-gray-500 mt-1">Employees and families</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="w-8 h-8 text-orange-500" />
                  </div>
                  <div className="text-3xl font-bold text-orange-500 mb-2">40%</div>
                  <div className="text-gray-600 font-medium">Cost Savings</div>
                  <p className="text-xs text-gray-500 mt-1">Compared to urban centers</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="text-3xl font-bold text-purple-600 mb-2">25+</div>
                  <div className="text-gray-600 font-medium">Corporate Partners</div>
                  <p className="text-xs text-gray-500 mt-1">Achieving CSR goals</p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-8 shadow-sm">
                <h4 className="text-xl font-bold text-gray-900 text-center mb-6">The RuralShores Difference</h4>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-blue-600 mb-2">🎯</div>
                    <h5 className="font-semibold text-gray-900 mb-2">Quality Focus</h5>
                    <p className="text-gray-600 text-sm">ISO certified processes ensuring consistent quality delivery</p>
                  </div>
                  <div className="text-center">
                    <div className="text-green-600 mb-2">🌱</div>
                    <h5 className="font-semibold text-gray-900 mb-2">Sustainable Impact</h5>
                    <p className="text-gray-600 text-sm">Long-term community development and environmental preservation</p>
                  </div>
                  <div className="text-center">
                    <div className="text-orange-500 mb-2">🤝</div>
                    <h5 className="font-semibold text-gray-900 mb-2">Partnership Approach</h5>
                    <p className="text-gray-600 text-sm">Collaborative model ensuring mutual success and growth</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
