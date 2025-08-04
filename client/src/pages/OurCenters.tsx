import Hero from '@/components/Hero';
import StatsSection from '@/components/StatsSection';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { MapPin, Wifi, Zap, Shield, Users, GraduationCap, Leaf } from 'lucide-react';

export default function OurCenters() {
  const ref1 = useScrollAnimation();
  const ref2 = useScrollAnimation();
  const ref3 = useScrollAnimation();

  const stats = [
    { number: "13", label: "Centers", color: "text-blue-600" },
    { number: "9", label: "States", color: "text-green-600" },
    { number: "12", label: "Languages", color: "text-orange-500" },
    { number: "3000+", label: "Employees", color: "text-blue-600" }
  ];

  const selectionCriteria = [
    {
      icon: MapPin,
      title: "Strategic Location",
      description: "Small town or large village (15,000 – 40,000 population size)"
    },
    {
      icon: MapPin,
      title: "Accessibility",
      description: "Easily accessible by road from all surrounding villages"
    },
    {
      icon: Zap,
      title: "Reliable Power",
      description: "Consistent and reliable power supply infrastructure"
    },
    {
      icon: Wifi,
      title: "Connectivity",
      description: "Availability of two broadband service providers"
    },
    {
      icon: Shield,
      title: "Safety",
      description: "Availability of sufficient resources and less prone to natural calamities"
    }
  ];

  return (
    <div>
      <Hero 
        title="Our Centers"
        subtitle="Let us bring jobs to the villages and not villages to the jobs - Murali Vullaganti"
        backgroundImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
      />

      <StatsSection stats={stats} className="bg-gray-50" />

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref1} className="animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Overview</h2>
            <div className="max-w-4xl mx-auto text-lg text-gray-600 leading-relaxed space-y-6">
              <p>
                RuralShores' business model has been created to ensure scalability and sustainability of its operations by creating real value, not only for the shareholders, but for all stakeholders and to have a positive contribution to the communities in which it functions. Hence utmost care is taken to ensure the standardization of the centers across the landscape of India.
              </p>
              <p>
                Most of our rural centers are fully owned by RuralShores. However, for few, the investment in infrastructure (land, building, equipment) is made by our partners (rural entrepreneurs) while RuralShores manages the business. The ownership model has however no bearing on business of RuralShores.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Center Locations Strategy */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div ref={ref2} className="animate-on-scroll">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Center Locations & Selection Strategy</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                The selection of the location is very vital so that the core objective of RuralShores is achieved. The following defined parameters help us in selecting a Center:
              </p>
              
              <div className="space-y-6">
                {selectionCriteria.map((criteria, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <criteria.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{criteria.title}</h3>
                      <p className="text-gray-600">{criteria.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div ref={ref2} className="animate-on-scroll">
              <img 
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Map of India showing rural centers" 
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* New Site Opening in Assam */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref3} className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-8 lg:p-12 animate-on-scroll">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">New Site Opening in Garchuk, Assam</h2>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
              <div>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  RuralShores is thrilled to announce the opening of our new site in Assam, a significant milestone in our journey of growth and community engagement. This expansion is not just about business; it's about making a meaningful impact on the lives of people in the Northeast region.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <Users className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Empowering the Local Community</h3>
                      <p className="text-gray-600">Our new site in Assam will provide employment opportunities for 500 individuals, fostering economic growth and stability in the area. We are committed to hiring locally, ensuring that the benefits of this expansion are felt directly by the community.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <GraduationCap className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Investing in People</h3>
                      <p className="text-gray-600">RuralShores always believes that our employees are our greatest asset. Our new site will offer comprehensive training programs, career development opportunities, and a supportive work environment. We aim to empower our employees with the skills and knowledge they need to succeed and grow within our company.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <Leaf className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Sustainable and Inclusive Growth</h3>
                      <p className="text-gray-600">Our commitment to sustainability and inclusivity will be at the forefront of our operations in Assam. We will implement eco-friendly practices and promote a diverse and inclusive workplace culture. By doing so, we hope to set a standard for responsible business practices in the region.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                  alt="Modern rural center building" 
                  className="rounded-lg shadow-sm w-full h-32 object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                  alt="Training room with computers" 
                  className="rounded-lg shadow-sm w-full h-32 object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                  alt="Group of rural employees" 
                  className="rounded-lg shadow-sm w-full h-32 object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                  alt="Modern workplace setup" 
                  className="rounded-lg shadow-sm w-full h-32 object-cover"
                />
              </div>
            </div>

            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Community Engagement & Looking Ahead</h3>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Beyond providing jobs, we are dedicated to engaging with the local community through various initiatives. We plan to collaborate with local organizations to support skill development, healthcare, and other essential services. The opening of our new site in Garchuk, Assam marks the beginning of an exciting chapter for our company and the local community.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
