import { Cookie, Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-700/50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-bakery-gold to-yellow-600 rounded-lg flex items-center justify-center">
                <Cookie className="text-gray-900 w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-white">BonaFide Bakes</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Handcrafted goodness, baked fresh daily. Bringing joy to your everyday moments with artisanal treats made with love.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-dark-surface rounded-lg flex items-center justify-center hover:bg-bakery-gold hover:text-gray-900 transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-dark-surface rounded-lg flex items-center justify-center hover:bg-bakery-gold hover:text-gray-900 transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-dark-surface rounded-lg flex items-center justify-center hover:bg-bakery-gold hover:text-gray-900 transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Contact Us</h3>
            <div className="space-y-4 text-gray-400">
              <div className="flex items-center space-x-3">
                <MapPin className="text-bakery-gold w-5 h-5" />
                <span>123 Baker Street, Artisan District</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-bakery-gold w-5 h-5" />
                <span>+1 (555) 123-BAKE</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-bakery-gold w-5 h-5" />
                <span>hello@bonafidebakes.com</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Opening Hours</h3>
            <div className="space-y-3 text-gray-400">
              <div className="flex justify-between">
                <span>Mon - Fri</span>
                <span>6:00 AM - 7:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span>7:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>8:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700/50 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 BonaFide Bakes. All rights reserved. Made with <span className="text-red-500">♥</span> and lots of flour.</p>
        </div>
      </div>
    </footer>
  );
}
