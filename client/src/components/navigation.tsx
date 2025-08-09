import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Cookie } from "lucide-react";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed w-full z-50 glassmorphism border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-bakery-gold to-yellow-600 rounded-lg flex items-center justify-center">
              <Cookie className="text-gray-900 w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-white">BonaFide Bakes</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection("home")}
              className="text-gray-300 hover:text-bakery-gold transition-colors duration-300"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection("values")}
              className="text-gray-300 hover:text-bakery-gold transition-colors duration-300"
            >
              Our Values
            </button>
            <button 
              onClick={() => scrollToSection("products")}
              className="text-gray-300 hover:text-bakery-gold transition-colors duration-300"
            >
              What We Bake
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="text-gray-300 hover:text-bakery-gold transition-colors duration-300"
            >
              Get in Touch
            </button>
            <Button className="bg-gradient-to-r from-bakery-gold to-yellow-600 text-gray-900 hover:shadow-lg hover:shadow-bakery-gold/25 transition-all duration-300">
              Order Now
            </Button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden glassmorphism border-t border-white/10 mt-4 p-4 rounded-lg">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection("home")}
                className="text-gray-300 hover:text-bakery-gold transition-colors duration-300 text-left"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("values")}
                className="text-gray-300 hover:text-bakery-gold transition-colors duration-300 text-left"
              >
                Our Values
              </button>
              <button 
                onClick={() => scrollToSection("products")}
                className="text-gray-300 hover:text-bakery-gold transition-colors duration-300 text-left"
              >
                What We Bake
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-gray-300 hover:text-bakery-gold transition-colors duration-300 text-left"
              >
                Get in Touch
              </button>
              <Button className="bg-gradient-to-r from-bakery-gold to-yellow-600 text-gray-900">
                Order Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
