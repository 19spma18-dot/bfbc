import { MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WhatsAppBannerProps {
  onWhatsAppClick: () => void;
}

export default function WhatsAppBanner({ onWhatsAppClick }: WhatsAppBannerProps) {
  return (
    <div className="glassmorphism rounded-2xl p-6 mb-8 border border-[#C1A06E]/30 bg-gradient-to-r from-[#254569]/80 to-[#1a3147]/80 backdrop-blur-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-[#C1A06E] to-[#d4b378] rounded-full flex items-center justify-center animate-pulse">
            <MessageCircle className="w-6 h-6 text-[#254569]" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-1">
              Order instantly via WhatsApp
            </h3>
            <p className="text-[#C1A06E] text-sm">
              Browse our fresh menu & place orders directly
            </p>
          </div>
        </div>
        
        <Button
          onClick={onWhatsAppClick}
          className="bg-gradient-to-r from-[#C1A06E] to-[#d4b378] hover:from-[#d4b378] hover:to-[#C1A06E] text-[#254569] font-semibold px-6 py-3 rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-[#C1A06E]/25"
        >
          Start Chat
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}