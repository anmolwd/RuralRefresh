import Hero from '@/components/Hero';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Play, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ClientTestimonials() {
  const ref1 = useScrollAnimation();
  const ref2 = useScrollAnimation();
  const ref3 = useScrollAnimation();

  return (
    <div>
      <Hero 
        title="Client Testimonials"
        description="Hear directly from our clients about their experience partnering with RuralShores and the impact we've created together"
        backgroundImage="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Testimonial - Flipkart */}
          <div ref={ref1} className="mb-20 animate-on-scroll">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Featured Success Story</h2>
            
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-8 lg:p-12">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="text-white">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-lg">F</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">Flipkart Partnership</h3>
                      <p className="text-orange-100">Impact Sourcing Success Story</p>
                    </div>
                  </div>
                  <p className="text-orange-100 mb-6 text-lg leading-relaxed">
                    Discover how Flipkart partnered with RuralShores to create meaningful impact in rural communities while achieving business objectives. This exclusive podcast showcases our collaborative approach to impact sourcing and the tangible results we deliver.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <span className="text-orange-100">Successful rural talent deployment</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <span className="text-orange-100">Measurable social impact creation</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <span className="text-orange-100">Cost-effective business solutions</span>
                    </div>
                  </div>
                  <div className="mt-8">
                    <a 
                      href="https://stories.flipkart.com/flipkart-jobs-ruralshores-impact-sourcing/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                    >
                      <Play className="w-4 h-4" />
                      <span>Listen to Podcast</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                <div className="relative">
                  <div className="bg-black bg-opacity-20 rounded-lg aspect-video flex items-center justify-center backdrop-blur-sm">
                    <div className="text-center text-white">
                      <Play className="w-16 h-16 mb-4 mx-auto opacity-90" />
                      <p className="text-lg font-medium mb-2">Podcast made by Flipkart on RuralShores</p>
                      <p className="text-sm opacity-80">Impact Sourcing Success Story</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Video Testimonial */}
          <div ref={ref2} className="mb-20 animate-on-scroll">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Video Testimonials</h2>
            
            <div className="bg-gray-50 rounded-xl p-8">
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  RuralShores – Providing Employment in Rural India
                </h3>
                <p className="text-gray-600">Supported by Larsen and Toubro Infotech</p>
              </div>
              <div className="relative max-w-4xl mx-auto">
                <div className="bg-black rounded-lg aspect-video flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Play className="w-8 h-8" />
                    </div>
                    <p className="text-lg font-medium mb-2">Client & Employee Testimonials</p>
                    <p className="text-sm opacity-80">Featuring success stories and community impact</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Client Logos */}
          <div ref={ref3} className="mb-16 animate-on-scroll">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Trusted Partners</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-12">
              {[
                "CLIENT 1", "CLIENT 2", "CLIENT 3", "CLIENT 4", 
                "CLIENT 5", "CLIENT 6", "CLIENT 7", "CLIENT 8",
                "CLIENT 9", "CLIENT 10", "CLIENT 11", "CLIENT 12"
              ].map((client, index) => (
                <div key={index} className="bg-white rounded-lg p-6 flex items-center justify-center h-24 shadow-sm hover:shadow-md transition-shadow border border-gray-200">
                  <span className="text-gray-500 font-bold text-sm">{client}</span>
                </div>
              ))}
            </div>

            <div className="text-center">
              <p className="text-lg text-gray-600 mb-6">
                From Proof of Concept to complete ramp-up in very short time - that's the proof of confidence our clients have in us.
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg">
                Become Our Partner
              </Button>
            </div>
          </div>

          {/* What Clients Say */}
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-8 lg:p-12">
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">What Our Clients Value Most</h3>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-600 font-bold text-lg">⚡</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Rapid Deployment</h4>
                <p className="text-gray-600 text-sm">"RuralShores helped us scale from pilot to full operations in record time with minimal friction"</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-600 font-bold text-lg">🎯</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Quality Excellence</h4>
                <p className="text-gray-600 text-sm">"Consistent high-quality output with dedicated teams that understand our business needs"</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-orange-500 font-bold text-lg">💝</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Social Impact</h4>
                <p className="text-gray-600 text-sm">"Partnering with RuralShores allows us to achieve our CSR goals while getting excellent service"</p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <div className="bg-white rounded-lg p-6 shadow-sm inline-block">
                <p className="text-gray-600 italic text-lg mb-4">
                  "Working with RuralShores has been transformational for our business operations and social impact goals. Their commitment to quality and community development aligns perfectly with our values."
                </p>
                <div className="text-sm text-gray-500">
                  <strong>Leading Global Technology Company</strong><br />
                  Fortune 500 Client
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
