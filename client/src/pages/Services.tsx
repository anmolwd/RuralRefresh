import Hero from '@/components/Hero';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { 
  Database, 
  Headphones, 
  Calculator, 
  Search, 
  Cpu, 
  BookOpen,
  Users,
  BarChart,
  FileText,
  Globe,
  Shield,
  TrendingUp
} from 'lucide-react';

export default function Services() {
  const ref1 = useScrollAnimation();
  const ref2 = useScrollAnimation();
  const ref3 = useScrollAnimation();

  const services = [
    {
      icon: Database,
      title: "Data Entry & Processing",
      description: "High-volume data entry, digitization, and data processing services with 99.9% accuracy",
      features: ["Online/Offline Data Entry", "Data Conversion", "Database Management", "Document Digitization"]
    },
    {
      icon: Headphones,
      title: "Customer Support",
      description: "24/7 multilingual customer service and technical support solutions",
      features: ["Inbound/Outbound Calls", "Email Support", "Chat Support", "Technical Helpdesk"]
    },
    {
      icon: Calculator,
      title: "Finance & Accounting",
      description: "Comprehensive financial services and accounting support",
      features: ["Bookkeeping", "Invoice Processing", "Payroll Management", "Financial Analysis"]
    },
    {
      icon: Search,
      title: "Research & Analytics",
      description: "Market research, data analysis, and business intelligence services",
      features: ["Market Research", "Data Analysis", "Report Generation", "Competitive Intelligence"]
    },
    {
      icon: Cpu,
      title: "IT Services",
      description: "Technology solutions and IT support services",
      features: ["Software Development", "System Maintenance", "IT Support", "Database Administration"]
    },
    {
      icon: BookOpen,
      title: "Content Services",
      description: "Content creation, editing, and management services",
      features: ["Content Writing", "Copy Editing", "Translation", "Content Management"]
    }
  ];

  const industries = [
    {
      icon: Users,
      title: "Healthcare",
      description: "Medical data processing, patient record management, and healthcare analytics"
    },
    {
      icon: BarChart,
      title: "Banking & Finance",
      description: "Financial data processing, loan documentation, and compliance support"
    },
    {
      icon: FileText,
      title: "Insurance",
      description: "Claims processing, policy administration, and risk assessment support"
    },
    {
      icon: Globe,
      title: "E-commerce",
      description: "Product catalog management, order processing, and customer support"
    },
    {
      icon: Shield,
      title: "Legal",
      description: "Document review, legal research, and case management support"
    },
    {
      icon: TrendingUp,
      title: "Retail",
      description: "Inventory management, customer analytics, and sales support"
    }
  ];

  return (
    <div>
      <Hero 
        title="Our Services"
        subtitle="Comprehensive Business Process Solutions"
        description="Delivering world-class services from rural India with exceptional quality, competitive pricing, and positive social impact"
        backgroundImage="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
      />

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref1} className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What We Offer</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From data processing to customer support, we provide end-to-end business process solutions that help organizations scale efficiently while creating positive social impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Expertise */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref2} className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Industry Expertise</h2>
            <p className="text-xl text-gray-600">
              Specialized solutions tailored to specific industry requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <industry.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{industry.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref3} className="animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">Why Choose RuralShores?</h2>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Unique Value Proposition</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Cost Effective</h4>
                      <p className="text-gray-600 text-sm">30-40% cost savings compared to urban centers without compromising quality</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Shield className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">High Quality</h4>
                      <p className="text-gray-600 text-sm">ISO certified processes ensuring 99.5%+ accuracy and quality delivery</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-4 h-4 text-orange-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Low Attrition</h4>
                      <p className="text-gray-600 text-sm">5% average attrition rate vs 25-30% industry average</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Globe className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Social Impact</h4>
                      <p className="text-gray-600 text-sm">Achieve CSR objectives while getting exceptional business results</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-8">
                <h4 className="text-xl font-bold text-gray-900 mb-6">Service Guarantee</h4>
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="text-2xl font-bold text-blue-600 mb-1">99.5%</div>
                    <div className="text-sm text-gray-600">Quality Assurance</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="text-2xl font-bold text-green-600 mb-1">24/7</div>
                    <div className="text-sm text-gray-600">Support Coverage</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="text-2xl font-bold text-orange-500 mb-1">48hrs</div>
                    <div className="text-sm text-gray-600">Response Time</div>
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