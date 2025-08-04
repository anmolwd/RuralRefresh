import Hero from '@/components/Hero';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { User, Award, Building, Briefcase } from 'lucide-react';

export default function Leadership() {
  const ref1 = useScrollAnimation();

  const leaders = [
    {
      name: "Murali Vullaganti",
      position: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      bio: "Visionary leader who founded RuralShores with the mission to bring jobs to villages. Murali has over 20 years of experience in business process outsourcing and rural development.",
      achievements: ["Founded RuralShores in 2008", "Pioneer in rural BPO concept", "Multiple industry awards recipient"]
    },
    {
      name: "Leadership Team Member",
      position: "Chief Operating Officer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      bio: "Experienced operations leader with expertise in scaling rural business operations and maintaining quality standards across multiple centers.",
      achievements: ["15+ years in operations", "Led expansion to 13 centers", "Quality excellence champion"]
    },
    {
      name: "Leadership Team Member",
      position: "Chief Technology Officer",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      bio: "Technology innovator driving digital transformation initiatives and implementing cutting-edge solutions for rural technology infrastructure.",
      achievements: ["Technology infrastructure development", "Digital innovation leader", "Rural connectivity expert"]
    }
  ];

  return (
    <div>
      <Hero 
        title="Leadership Team"
        subtitle="Visionary Leaders Driving Rural Transformation"
        description="Meet the experienced professionals who guide RuralShores' mission to create sustainable employment opportunities in rural India"
        backgroundImage="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref1} className="animate-on-scroll">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Leadership</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                A team of experienced professionals committed to creating positive impact through innovative business solutions and rural development.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {leaders.map((leader, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
                  <div className="relative mb-6">
                    <img 
                      src={leader.image} 
                      alt={leader.name}
                      className="w-32 h-32 rounded-full mx-auto object-cover"
                    />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{leader.name}</h3>
                  <p className="text-blue-600 font-medium mb-4">{leader.position}</p>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{leader.bio}</p>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 text-sm">Key Achievements:</h4>
                    <ul className="space-y-1">
                      {leader.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                          <span className="text-gray-600 text-xs">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}