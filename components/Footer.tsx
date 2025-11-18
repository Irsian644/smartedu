import Link from 'next/link';
import { Car, Facebook, Instagram, Twitter, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-green-500 p-2 rounded-lg">
                <Car className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl text-white">
                SmartDrive <span className="text-green-500">EDU</span>
              </span>
            </div>
            <p className="text-sm">
              Combining voice technology and digital learning to improve road safety in Albania.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-green-500 transition-colors">Home</Link></li>
              <li><Link href="/voice-assistant" className="hover:text-green-500 transition-colors">Voice Assistant</Link></li>
              <li><Link href="/driving-school" className="hover:text-green-500 transition-colors">Driving School</Link></li>
              <li><Link href="/kids-education" className="hover:text-green-500 transition-colors">Kids Education</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Information</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/features" className="hover:text-green-500 transition-colors">Features</Link></li>
              <li><Link href="/about" className="hover:text-green-500 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-green-500 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Connect</h3>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="hover:text-green-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-green-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-green-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>info@smartdriveedu.al</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+355 69 123 4567</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} SmartDrive EDU. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
