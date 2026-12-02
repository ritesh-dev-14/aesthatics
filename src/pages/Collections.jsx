import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Replace these with your actual image paths
import image2 from '../images/image2.webp';
import image3 from '../images/image3.webp';
import image5 from '../images/image5.webp';
import image8 from '../images/image8.webp';

const CATEGORIES = ["All", "Curtains", "Upholstery", "Blinds", "Accessories"];

const COLLECTIONS = [
  {
    id: 1,
    title: "Luxury Sheer & Blackout Curtains",
    category: "Curtains",
    subtitle: "Artisanal Drapes & Light Control",
    desc: "Crafted from fine Belgian linen and silk blends. Designed to diffuse daylight gracefully or provide total darkness with thermal insulation. Every fold is mathematically proportioned to hang with flawless precision in your living space.",
    image: image8,
    priceRange: "From $240 / panel",
    badge: "Bestseller",
    specs: ["100% Belgian Linen & Silk", "Custom Drop & Heading Styles", "Thermal & Acoustic Lining Available", "Dry Clean Only"],
    colors: ["#E6E2DD", "#C4B5A5", "#3A3835"]
  },
  {
    id: 2,
    title: "Velvet & Bouclé Upholstery",
    category: "Upholstery",
    subtitle: "Tactile Elegance for Furniture",
    desc: "Heavyweight fabrics engineered for high traffic while offering unmatched softness and rich depth of color. Our bouclé integrates multi-tonal threads for a dimensional, architecturally engaging finish.",
    image: image5,
    priceRange: "From $85 / yard",
    badge: "New Release",
    specs: ["Martindale Rub Count > 50,000", "Stain & Liquid Repellent Finish", "Eco-Certified Oeko-Tex Standard", "UV Fade Resistant"],
    colors: ["#2C3E35", "#8C6D53", "#D9C8B4"]
  },
  {
    id: 3,
    title: "Architectural Roman Blinds",
    category: "Blinds",
    subtitle: "Precision Light Sculpting",
    desc: "Sleek, tailored window coverings providing crisp horizontal folds and effortless motorized control options. Seamlessly integrates with smart home systems to follow your daily circadian rhythms.",
    image: image3,
    priceRange: "From $180 / unit",
    badge: "Smart Home Compatible",
    specs: ["Manual or Smart Motorized Drive", "UV Protection & Heat Reduction", "Custom Sizing & Border Trims", "Whisper-Quiet Motors"],
    colors: ["#F5F5F0", "#A8A39D", "#1C1B1A"]
  },
  {
    id: 4,
    title: "Bespoke Silk Throw Cushions",
    category: "Accessories",
    subtitle: "Decorative Accent Touches",
    desc: "Hand-finished accent pillows featuring metallic weaves, subtle geometric piping, and hypoallergenic duck-down filling. Designed to be the crowning jewel of your interior landscape.",
    image: image2,
    priceRange: "From $65 / set",
    badge: "Handcrafted",
    specs: ["Hidden Zipper Closure", "Includes Premium Down Insert", "Double-Stitched Piping", "Dry Clean Recommended"],
    colors: ["#D4AF37", "#4A3B32", "#E8E5DF"]
  }
];

export default function Collections() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCollections = activeCategory === "All"
    ? COLLECTIONS
    : COLLECTIONS.filter(item => item.category === activeCategory);

  return (
    <div className="bg-[#FAF8F5] min-h-screen text-[#222222] font-sans overflow-hidden">
      
      {/* 1. ANIMATED HERO COLLAGE SECTION */}
      <div className="relative min-h-[70vh] md:min-h-screen flex flex-col items-center justify-center pt-24 pb-12 px-6">
        
        {/* Background Floating Images (The "All images in one" animation) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 flex items-center justify-center">
          <motion.img 
            initial={{ opacity: 0, rotate: -10, x: -100, y: 50 }}
            animate={{ opacity: 0.15, rotate: -5, x: '-30vw', y: '-10vh' }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src={image8} className="absolute w-64 md:w-96 aspect-[3/4] object-cover rounded-2xl blur-[2px]" 
          />
          <motion.img 
            initial={{ opacity: 0, rotate: 10, x: 100, y: -50 }}
            animate={{ opacity: 0.15, rotate: 5, x: '30vw', y: '10vh' }}
            transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
            src={image5} className="absolute w-64 md:w-96 aspect-[3/4] object-cover rounded-2xl blur-[1px]" 
          />
          <motion.img 
            initial={{ opacity: 0, y: 150 }}
            animate={{ opacity: 0.1, y: '25vh' }}
            transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
            src={image3} className="absolute w-72 md:w-[30rem] aspect-video object-cover rounded-2xl blur-[3px]" 
          />
        </div>

        {/* Hero Text */}
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-xs md:text-sm uppercase tracking-[0.4em] text-[#C5A059] font-semibold block mb-6"
          >
            Haute Couture Textiles
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-light text-[#1A1A1A] mb-8 tracking-tight leading-tight"
          >
            Seasonal <br/> Collections
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-500 max-w-2xl mx-auto font-light leading-relaxed text-lg md:text-xl"
          >
            Explore our curation of high-performance fabrics, tactile weaves, and custom window architectures tailored for elevated living.
          </motion.p>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-widest text-gray-400 mb-2">Scroll to Explore</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-px h-12 bg-gradient-to-b from-[#C5A059] to-transparent"
          />
        </motion.div>
      </div>

      {/* 2. STICKY FILTER BAR */}
      <div className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-black/5 py-4 px-6">
        <div className="max-w-7xl mx-auto flex overflow-x-auto hide-scrollbar gap-2 md:gap-4 justify-start md:justify-center items-center pb-2 md:pb-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-6 py-2.5 text-xs uppercase tracking-widest rounded-full transition-all duration-500 ${
                activeCategory === cat
                  ? "bg-[#1A1A1A] text-white shadow-lg"
                  : "bg-transparent text-gray-500 hover:bg-black/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3. LENGTHY EDITORIAL SHOWCASE (Alternating Layout) */}
      <div className="w-full pb-32">
        <AnimatePresence mode='wait'>
          {filteredCollections.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.section 
                key={item.id}
                layout
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-150px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} min-h-[90vh] max-w-[1400px] mx-auto items-center gap-12 lg:gap-24 px-6 md:px-12 py-20 lg:py-32`}
              >
                
                {/* Image Side with Parallax Effect */}
                <div className="w-full lg:w-1/2 relative group">
                  <div className="overflow-hidden rounded-[2rem] aspect-[4/5] md:aspect-auto md:h-[75vh] w-full bg-gray-200">
                    <motion.img 
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Floating Badge */}
                  {item.badge && (
                    <motion.div 
                      initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5, duration: 0.6 }}
                      className={`absolute top-10 ${isEven ? '-left-6 md:-left-10' : '-right-6 md:-right-10'} bg-white text-[#1A1A1A] text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-full shadow-2xl z-10`}
                    >
                      {item.badge}
                    </motion.div>
                  )}
                </div>

                {/* Text & Specs Side */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-8">
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-xs uppercase tracking-[0.2em] text-[#C5A059] font-bold">
                        0{index + 1} // {item.category}
                      </span>
                      <div className="h-px bg-gray-300 flex-grow" />
                    </div>
                    
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#1A1A1A] leading-[1.1] mb-4">
                      {item.title}
                    </h2>
                    <p className="text-sm text-gray-400 uppercase tracking-widest mb-6">
                      {item.subtitle}
                    </p>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
                      {item.desc}
                    </p>
                  </div>

                  {/* Specifications Block */}
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 max-w-lg">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] mb-4 border-b border-gray-100 pb-4">
                      Technical Specifications
                    </h4>
                    <ul className="space-y-3 mb-6">
                      {item.specs.map((spec, idx) => (
                        <li key={idx} className="text-sm text-gray-500 flex items-start gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-1.5 flex-shrink-0" />
                          {spec}
                        </li>
                      ))}
                    </ul>
                    
                    {/* Palette */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <span className="text-xs text-gray-400 uppercase tracking-wider">Colorways</span>
                      <div className="flex space-x-2">
                        {item.colors.map((color, i) => (
                          <div 
                            key={i} 
                            className="w-6 h-6 rounded-full border border-black/10 shadow-inner" 
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pricing and Action */}
                  <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-400 uppercase tracking-wider mb-1">Pricing</span>
                      <span className="text-2xl font-serif text-[#1A1A1A]">{item.priceRange}</span>
                    </div>
                    <button className="w-full sm:w-auto px-10 py-4 bg-[#1A1A1A] hover:bg-[#C5A059] text-white text-xs uppercase tracking-widest font-semibold rounded-full transition-all duration-300 shadow-xl hover:shadow-[#C5A059]/20 hover:-translate-y-1">
                      Request Swatch
                    </button>
                  </div>
                </div>

              </motion.section>
            );
          })}
        </AnimatePresence>
      </div>

    </div>
  );
}