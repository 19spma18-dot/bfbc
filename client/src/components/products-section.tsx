import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

const products = [
  {
    name: "Cookies",
    description: "Handcrafted with premium chocolate and organic ingredients",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    name: "Biscuits", 
    description: "Flaky, buttery perfection served warm daily",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    name: "Brownies",
    description: "Decadent chocolate treats with the perfect fudgy texture",
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    name: "Artisan Bread",
    description: "Traditional sourdough and specialty loaves baked fresh",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    name: "Crackers",
    description: "Crispy, wholesome crackers perfect for any occasion",
    image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  }
];

export default function ProductsSection() {
  return (
    <section id="products" className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white">What We Bake</h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            From classic cookies to artisanal breads, every item is crafted with premium ingredients and traditional techniques.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
          {products.map((product, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="glassmorphism rounded-2xl p-6 text-center hover:border-bakery-gold/50 border border-gray-700/50 transform hover:scale-105 transition-all duration-300 h-full">
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img 
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white">{product.name}</h3>
                <p className="text-gray-400 text-sm">{product.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center space-y-6">
          <div className="max-w-md mx-auto glassmorphism rounded-2xl p-6 border border-[#C1A06E]/30 bg-gradient-to-r from-[#254569]/80 to-[#1a3147]/80">
            <p className="text-[#C1A06E] text-sm mb-4">💬 Quick Order</p>
            <h3 className="text-white text-lg font-semibold mb-2">Order directly via WhatsApp</h3>
            <p className="text-gray-300 text-sm mb-4">Chat with us to place your order instantly</p>
            <Button 
              onClick={() => {
                const whatsappNumber = "+15551234567"; 
                const catalogMessage = "Hi! I'd like to order some fresh baked goods. Can you show me today's menu?";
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
              }}
              className="w-full bg-gradient-to-r from-[#C1A06E] to-[#d4b378] hover:from-[#d4b378] hover:to-[#C1A06E] text-[#254569] font-semibold py-3 rounded-full transition-all duration-300"
            >
              Chat & Order Now
            </Button>
          </div>
          
          <Button className="bg-gradient-to-r from-bakery-gold to-yellow-600 text-gray-900 px-8 py-4 text-lg font-semibold hover:shadow-lg hover:shadow-bakery-gold/25 transform hover:scale-105 transition-all duration-300">
            <ShoppingCart className="mr-2 w-5 h-5" />
            Browse Full Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
