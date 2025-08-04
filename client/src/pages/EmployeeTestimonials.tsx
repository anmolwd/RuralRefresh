import Hero from '@/components/Hero';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Play, Quote, Users, Heart } from 'lucide-react';

export default function EmployeeTestimonials() {
  const ref1 = useScrollAnimation();
  const ref2 = useScrollAnimation();

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Data Processing Specialist",
      location: "Kopargaon Center",
      quote: "Working at RuralShores has transformed my life. I can now support my family while staying close to home. The training and growth opportunities are excellent.",
      video: true
    },
    {
      name: "Ravi Kumar",
      role: "Customer Support Executive",
      location: "Dhavalgaon Center",
      quote: "RuralShores gave me the opportunity to use technology and serve international clients right from my village. I'm proud to be part of this journey.",
      video: true
    },
    {
      name: "Sunita Patel",
      role: "Quality Analyst",
      location: "Sonari Center",
      quote: "The work environment is professional and supportive. I've learned so much and grown in my career without having to leave my community.",
      video: false
    }
  ];

  return (
    <div>
      <Hero 
        title="Employee Testimonials"
        subtitle="Voices from Our Rural Workforce"
        description="Hear directly from our employees about their experiences, growth, and the impact RuralShores has made in their lives and communities"
        backgroundImage="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
      />

      {/* Featured Video Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref1} className="text-center mb-12 animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Employee Stories</h2>
            <p className="text-xl text-gray-600">
              Watch our employees share their journeys and experiences
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-black rounded-xl aspect-video flex items-center justify-center mb-8">
              <div className="text-center text-white">
                <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Employee Success Stories</h3>
                <p className="text-gray-300">Featuring testimonials from our rural workforce</p>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-gray-600 italic">
                "RuralShores – Providing Employment in Rural India" - Supported by Larsen and Toubro Infotech
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Individual Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref2} className="animate-on-scroll">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">What Our Employees Say</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 relative">
                  <div className="absolute top-4 right-4">
                    <Quote className="w-6 h-6 text-blue-200" />
                  </div>
                  
                  {testimonial.video && (
                    <div className="mb-4">
                      <div className="bg-gray-200 rounded-lg aspect-video flex items-center justify-center">
                        <div className="text-center">
                          <Play className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-xs text-gray-500">Video Testimonial</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <blockquote className="text-gray-600 italic mb-6 leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  <div className="border-t border-gray-200 pt-4">
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-blue-600 text-sm">{testimonial.role}</div>
                    <div className="text-gray-500 text-sm">{testimonial.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-20 bg-gradient-to-r from-green-500 to-blue-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-4xl font-bold mb-12">Employee Impact</h2>
            
            <div className="grid md:grid-cols-4 gap-8">
              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold mb-2">3000+</div>
                <div className="text-green-100 font-medium">Rural Youth Employed</div>
              </div>
              
              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold mb-2">70%</div>
                <div className="text-green-100 font-medium">Women Employees</div>
              </div>
              
              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold mb-2">5%</div>
                <div className="text-green-100 font-medium">Average Attrition</div>
              </div>
              
              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold mb-2">95%</div>
                <div className="text-green-100 font-medium">Employee Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}