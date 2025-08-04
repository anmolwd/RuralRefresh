import Hero from '@/components/Hero';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Building, Cpu, Heart, Handshake } from 'lucide-react';

export default function Acknowledgements() {
  const ref1 = useScrollAnimation();
  const ref2 = useScrollAnimation();

  return (
    <div>
      <Hero 
        title="Acknowledgements"
        description="We are grateful to the benevolent organizations who supported us during our hour of need"
        backgroundImage="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref1} className="text-center mb-16 animate-on-scroll">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-12 h-12 text-blue-600" />
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Support Partners</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We have been very fortunate to be helped by some benevolent organizations during our hour of need. We are deeply thankful for their unwavering support.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Larsen and Toubro Infotech */}
            <div ref={ref2} className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 shadow-sm animate-on-scroll">
              <div className="text-center mb-8">
                <div className="w-24 h-24 bg-white rounded-lg shadow-sm flex items-center justify-center mx-auto mb-6">
                  <Building className="w-12 h-12 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Larsen and Toubro Infotech</h3>
                <p className="text-blue-700 font-medium">Technology Infrastructure Partner</p>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Centers Established</h4>
                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <p className="text-sm text-gray-600">Dhavalgaon, Maharashtra</p>
                      <p className="text-sm text-gray-600">Sonari, Uttar Pradesh</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Support Provided</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Complete center equipment setup</li>
                    <li>• Infrastructure development</li>
                    <li>• Technical training support</li>
                    <li>• Ongoing mentorship</li>
                  </ul>
                </div>
              </div>
              
              <p className="text-gray-600 text-center italic">
                "LTI's timely support has led to job creation in remote areas, transforming local communities and providing sustainable employment opportunities."
              </p>
            </div>

            {/* Automation Anywhere */}
            <div ref={ref2} className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-8 shadow-sm animate-on-scroll">
              <div className="text-center mb-8">
                <div className="w-24 h-24 bg-white rounded-lg shadow-sm flex items-center justify-center mx-auto mb-6">
                  <Cpu className="w-12 h-12 text-orange-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Automation Anywhere</h3>
                <p className="text-orange-700 font-medium">RPA Technology Partner</p>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Center Established</h4>
                  <p className="text-sm text-gray-600">Kopargaon, Maharashtra</p>
                </div>
                
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Partnership Benefits</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Financial support for center setup</li>
                    <li>• IT hardware and infrastructure</li>
                    <li>• RPA platform licensing</li>
                    <li>• Technical training and certification</li>
                    <li>• Ongoing business collaboration</li>
                  </ul>
                </div>
                
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Ongoing Collaboration</h4>
                  <p className="text-sm text-gray-600">
                    We continue to work with Automation Anywhere in the field of Robotic Process Automation, leveraging their cutting-edge RPA Platform for client solutions.
                  </p>
                </div>
              </div>
              
              <p className="text-gray-600 text-center italic">
                "AASPL's support enabled job creation in Kopargaon and established a strong foundation for our RPA services."
              </p>
            </div>
          </div>

          {/* Impact Summary */}
          <div className="bg-gray-50 rounded-xl p-8 lg:p-12">
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Collective Impact</h3>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-blue-600 mb-2">3</div>
                <div className="text-gray-600 font-medium">Centers Established</div>
                <p className="text-sm text-gray-500 mt-2">Across Maharashtra & UP</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Handshake className="w-8 h-8 text-green-600" />
                </div>
                <div className="text-3xl font-bold text-green-600 mb-2">500+</div>
                <div className="text-gray-600 font-medium">Jobs Created</div>
                <p className="text-sm text-gray-500 mt-2">Direct employment opportunities</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-orange-500" />
                </div>
                <div className="text-3xl font-bold text-orange-500 mb-2">2000+</div>
                <div className="text-gray-600 font-medium">Lives Impacted</div>
                <p className="text-sm text-gray-500 mt-2">Employees and families</p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-sm">
              <h4 className="text-xl font-bold text-gray-900 text-center mb-6">Partnership Values</h4>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-blue-600 mb-2">🤝</div>
                  <h5 className="font-semibold text-gray-900 mb-2">Trust</h5>
                  <p className="text-gray-600 text-sm">Built on mutual respect and shared vision</p>
                </div>
                <div className="text-center">
                  <div className="text-green-600 mb-2">🎯</div>
                  <h5 className="font-semibold text-gray-900 mb-2">Impact</h5>
                  <p className="text-gray-600 text-sm">Measurable community transformation</p>
                </div>
                <div className="text-center">
                  <div className="text-orange-500 mb-2">⚡</div>
                  <h5 className="font-semibold text-gray-900 mb-2">Speed</h5>
                  <p className="text-gray-600 text-sm">Rapid deployment and implementation</p>
                </div>
                <div className="text-center">
                  <div className="text-purple-600 mb-2">🌱</div>
                  <h5 className="font-semibold text-gray-900 mb-2">Growth</h5>
                  <p className="text-gray-600 text-sm">Sustainable long-term development</p>
                </div>
              </div>
            </div>
          </div>

          {/* Thank You Message */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Our Heartfelt Gratitude</h3>
              <p className="text-lg text-blue-100 max-w-3xl mx-auto">
                To Larsen and Toubro Infotech and Automation Anywhere Software Pvt Ltd - your support has not just helped RuralShores grow, but has transformed entire communities. Your belief in our mission and timely assistance has enabled us to create sustainable employment opportunities in remote areas where they were needed most.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
