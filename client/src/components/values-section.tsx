import { Heart, Flame, Leaf, Minimize2 } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Artisanal",
    description: "Every creation is handcrafted with thoughtful care. Each item born from a place of passion and dedication."
  },
  {
    icon: Flame,
    title: "Warm",
    description: "More than baked goods - love, hope and friendship you feel when you smell bread. As such we crave unity."
  },
  {
    icon: Leaf,
    title: "Wholesome", 
    description: "Super powered without sacrificing on the wholesome and healthy. Fun, ingredients are simply organic."
  },
  {
    icon: Minimize2,
    title: "Minimalist",
    description: "We craft every details with care concentration and purpose. Pure ingredients are honestly sourced."
  }
];

export default function ValuesSection() {
  return (
    <section id="values" className="py-20 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-gray-800"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white">Our Values</h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            These core principles guide everything we do at BonaFide Bakes, from ingredient selection to customer service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <div key={index} className="group">
                <div className="glassmorphism rounded-2xl p-8 text-center hover:border-bakery-gold/50 border border-gray-700/50 transform hover:scale-105 transition-all duration-300 h-full">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-bakery-gold to-yellow-600 rounded-2xl flex items-center justify-center group-hover:animate-float">
                    <IconComponent className="text-gray-900 w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-white">{value.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{value.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
