import { useState, useEffect } from "react";
import { MessageCircle, X, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function WhatsAppCTA() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [hasWhatsApp, setHasWhatsApp] = useState(false);

  const whatsappNumber = "+15551234567"; // Replace with actual WhatsApp Business number
  const businessName = "BonaFide Bakes";
  const catalogMessage = "Hello! I'd like to see your menu and place an order.";

  useEffect(() => {
    // Detect if device is mobile
    const checkIfMobile = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const isMobileDevice = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/.test(userAgent);
      setIsMobile(isMobileDevice);
      
      // Check if WhatsApp is installed (iOS/Android)
      if (isMobileDevice) {
        setHasWhatsApp(true); // Assume WhatsApp is available on mobile
      }
    };

    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(catalogMessage);
    
    if (isMobile && hasWhatsApp) {
      // Direct WhatsApp app link for mobile
      const whatsappUrl = `whatsapp://send?phone=${whatsappNumber}&text=${encodedMessage}`;
      window.location.href = whatsappUrl;
      
      // Fallback to web if app doesn't open
      setTimeout(() => {
        const webUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        window.open(webUrl, '_blank');
      }, 1500);
    } else {
      // Desktop or no WhatsApp - try WhatsApp Web first
      const webUrl = `https://web.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;
      const newWindow = window.open(webUrl, '_blank');
      
      // If blocked or failed, show QR code
      setTimeout(() => {
        if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
          setIsOpen(true);
        }
      }, 1000);
    }
  };

  const generateQRCodeUrl = () => {
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(catalogMessage)}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(whatsappUrl)}`;
  };

  return (
    <>
      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={handleWhatsAppClick}
          className="group relative w-16 h-16 bg-gradient-to-br from-[#254569] to-[#1a3147] hover:from-[#2d5075] hover:to-[#1f3a52] text-white rounded-full shadow-2xl hover:shadow-[#254569]/25 transform hover:scale-110 transition-all duration-300 border-2 border-[#C1A06E]/20 hover:border-[#C1A06E]/40"
          size="lg"
        >
          <MessageCircle className="w-7 h-7 group-hover:animate-bounce" />
          
          {/* Notification dot */}
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#C1A06E] rounded-full animate-pulse border-2 border-white"></div>
          
          {/* Tooltip */}
          <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="bg-[#254569] text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shadow-lg border border-[#C1A06E]/20">
              Order via WhatsApp
              <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-l-8 border-l-[#254569] border-y-4 border-y-transparent"></div>
            </div>
          </div>
        </Button>
      </div>

      {/* QR Code Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md bg-[#254569] border-[#C1A06E]/30 text-white">
          <DialogHeader>
            <DialogTitle className="text-center text-[#C1A06E] text-xl font-semibold">
              Connect with {businessName}
            </DialogTitle>
          </DialogHeader>
          
          <div className="flex flex-col items-center space-y-6 py-6">
            <div className="relative">
              <div className="p-4 bg-white rounded-2xl shadow-lg">
                <img 
                  src={generateQRCodeUrl()}
                  alt="WhatsApp QR Code"
                  className="w-48 h-48 object-contain"
                />
              </div>
              <div className="absolute -top-2 -right-2 w-12 h-12 bg-[#C1A06E] rounded-full flex items-center justify-center">
                <QrCode className="w-6 h-6 text-[#254569]" />
              </div>
            </div>
            
            <div className="text-center space-y-3">
              <h3 className="text-lg font-semibold text-[#C1A06E]">
                Scan to view our menu on WhatsApp
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
                {isMobile 
                  ? "Open your camera app and point it at the QR code to access our WhatsApp menu"
                  : "Use your phone's camera to scan this QR code and start chatting with us on WhatsApp"
                }
              </p>
            </div>
            
            <div className="flex items-center space-x-4 text-xs text-gray-400">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Instant responses</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-[#C1A06E] rounded-full"></div>
                <span>Fresh menu daily</span>
              </div>
            </div>
            
            <Button
              onClick={() => setIsOpen(false)}
              variant="outline"
              className="border-[#C1A06E]/50 text-[#C1A06E] hover:bg-[#C1A06E] hover:text-[#254569] transition-colors duration-300"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}