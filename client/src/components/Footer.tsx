import { Link } from 'wouter';
import { Globe, Phone, Mail, MapPin, Linkedin, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <Globe className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold">RuralShores</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Pioneering rural-focused socio-commercial initiative dedicated to creating sustainable employment opportunities in rural India.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about-us" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/services-1" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/our-centers" className="text-gray-400 hover:text-white transition-colors">Our Centers</Link></li>
              <li><Link href="/clients" className="text-gray-400 hover:text-white transition-colors">Clients</Link></li>
              <li><Link href="/leadership" className="text-gray-400 hover:text-white transition-colors">Leadership</Link></li>
              <li><Link href="/why-ruralshores" className="text-gray-400 hover:text-white transition-colors">Why RuralShores</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-blue-600" />
                <span>+91-80-4090-6737</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-blue-600" />
                <span>info@ruralshores.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span>Bangalore, Karnataka</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 RuralShores. All rights reserved. | ISO 27001 & ISAE 3402 Certified</p>
        </div>
      </div>
    </footer>
  );
}
