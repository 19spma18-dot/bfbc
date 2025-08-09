import { Button } from "@/components/ui/button";
import { ShoppingBag, Play, ChevronDown, MessageCircle } from "lucide-react";
import CountdownTimer from "./countdown-timer";
import WhatsAppBanner from "./whatsapp-banner";

export default function HeroSection() {
  const scrollToNext = () => {
    const element = document.getElementById("values");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleWhatsAppClick = () => {
    const whatsappNumber = "+15551234567"; 
    const catalogMessage = "Hello! I'd like to see your menu and place an order.";
    const encodedMessage = encodeURIComponent(catalogMessage);
    const isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(navigator.userAgent.toLowerCase());
    
    if (isMobile) {
      const whatsappUrl = `whatsapp://send?phone=${whatsappNumber}&text=${encodedMessage}`;
      window.location.href = whatsappUrl;
      setTimeout(() => {
        const webUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        window.open(webUrl, '_blank');
      }, 1500);
    } else {
      const webUrl = `https://web.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;
      window.open(webUrl, '_blank');
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/20 to-blue-900/20"></div>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-bakery-gold rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
        <div className="absolute top-40 right-20 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: "-2s" }}></div>
        <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: "-4s" }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-slide-up">
          <div className="mb-6">
            <span className="inline-block gradient-text text-sm font-semibold tracking-wider uppercase">
              Handcrafted with Love
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight text-shadow">
            <span className="block text-white">BonaFide Bakes</span>
            <span className="block text-3xl sm:text-4xl lg:text-5xl text-gray-300 font-light mt-2">
              Handcrafted Goodness, Baked Fresh Daily
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            At BonaFide Bakes, we believe in the magic of authentic, artisanal baking. 
            Every treat is crafted with premium ingredients and baked fresh to bring joy to your everyday moments.
          </p>

          <CountdownTimer />

          <WhatsAppBanner onWhatsAppClick={handleWhatsAppClick} />

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button className="bg-gradient-to-r from-bakery-gold to-yellow-600 text-gray-900 px-8 py-4 text-lg font-semibold hover:shadow-lg hover:shadow-bakery-gold/25 transform hover:scale-105 transition-all duration-300 animate-glow">
              <ShoppingBag className="mr-2 w-5 h-5" />
              Order Fresh Bakes Now
            </Button>
            
            <Button variant="outline" className="border-bakery-gold text-bakery-gold px-8 py-4 text-lg font-semibold hover:bg-bakery-gold hover:text-gray-900 transition-all duration-300">
              <Play className="mr-2 w-5 h-5" />
              Watch Our Story
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button 
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow hover:text-bakery-gold transition-colors"
      >
        <ChevronDown className="text-bakery-gold w-6 h-6" />
      </button>
    </section>
  );
}
