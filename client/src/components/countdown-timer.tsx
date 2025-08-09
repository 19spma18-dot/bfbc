import { useState, useEffect } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 2,
    hours: 14,
    minutes: 32,
    seconds: 15
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              } else {
                // Reset to next batch
                days = 2;
                hours = 14;
                minutes = 32;
                seconds = 15;
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="mb-12">
      <h3 className="text-2xl font-semibold mb-6 text-bakery-gold">The Oven Timer is Set</h3>
      <p className="text-gray-400 mb-6">Next batch fresh from the oven in:</p>
      
      <div className="flex items-center justify-center space-x-4 sm:space-x-8">
        <div className="text-center">
          <div className="glassmorphism rounded-2xl p-4 sm:p-6 min-w-[80px] sm:min-w-[100px] border border-gray-700/50">
            <div className="text-2xl sm:text-4xl font-bold text-bakery-gold mb-2">
              {formatNumber(timeLeft.days)}
            </div>
            <div className="text-xs sm:text-sm text-gray-400 uppercase tracking-wider">Days</div>
          </div>
        </div>
        
        <div className="text-bakery-gold text-2xl animate-pulse">:</div>
        
        <div className="text-center">
          <div className="glassmorphism rounded-2xl p-4 sm:p-6 min-w-[80px] sm:min-w-[100px] border border-gray-700/50">
            <div className="text-2xl sm:text-4xl font-bold text-bakery-gold mb-2">
              {formatNumber(timeLeft.hours)}
            </div>
            <div className="text-xs sm:text-sm text-gray-400 uppercase tracking-wider">Hours</div>
          </div>
        </div>
        
        <div className="text-bakery-gold text-2xl animate-pulse">:</div>
        
        <div className="text-center">
          <div className="glassmorphism rounded-2xl p-4 sm:p-6 min-w-[80px] sm:min-w-[100px] border border-gray-700/50">
            <div className="text-2xl sm:text-4xl font-bold text-bakery-gold mb-2">
              {formatNumber(timeLeft.minutes)}
            </div>
            <div className="text-xs sm:text-sm text-gray-400 uppercase tracking-wider">Minutes</div>
          </div>
        </div>
        
        <div className="text-bakery-gold text-2xl animate-pulse">:</div>
        
        <div className="text-center">
          <div className="glassmorphism rounded-2xl p-4 sm:p-6 min-w-[80px] sm:min-w-[100px] border border-gray-700/50">
            <div className="text-2xl sm:text-4xl font-bold text-bakery-gold mb-2">
              {formatNumber(timeLeft.seconds)}
            </div>
            <div className="text-xs sm:text-sm text-gray-400 uppercase tracking-wider">Seconds</div>
          </div>
        </div>
      </div>
    </div>
  );
}
