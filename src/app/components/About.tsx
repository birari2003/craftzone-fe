import { Heart, Leaf, Shield, Truck, Play, ArrowRight, Star } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Seo } from "./Seo";

interface AboutProps {
  onNavigate: (page: string) => void;
}

export function About({ onNavigate }: AboutProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={containerRef} className="bg-[#fdf8f4] overflow-hidden">
      <Seo
        title="About Us | Craftzone"
        description="Learn the story behind Craftzone — a marketplace built to celebrate handmade craftsmanship and support independent artisans across India."
        path="/about"
      />

      {/* Hero Section with Parallax */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Crafting process" 
            className="w-full h-[120%] object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-white/80 uppercase tracking-[0.3em] text-sm font-bold mb-6"
          >
            Since 2024
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            style={{ fontFamily: "'Playfair Display', serif" }} 
            className="text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-tight"
          >
            Crafting memories <br className="hidden md:block"/> into eternity
          </motion.h1>
          <motion.button 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
            className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto hover:bg-white/30 transition-colors group cursor-pointer border border-white/30"
          >
            <Play fill="white" className="text-white ml-2 group-hover:scale-110 transition-transform" />
          </motion.button>
        </div>
      </div>

      {/* Story Section */}
      <div className="py-32 px-6 max-w-7xl mx-auto relative z-10 bg-[#fdf8f4]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1544457070-4cd773b4d71e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Studio" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-xl border border-[rgba(180,140,140,0.15)] max-w-xs">
              <div className="flex gap-1 text-[#c47e8c] mb-3">
                <Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} />
              </div>
              <p className="font-serif italic text-[#3b2a2a] leading-relaxed">"The attention to detail is absolutely mesmerizing. I've never seen such beautiful craftsmanship."</p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#9a7e7e] mt-4">— Vogue Living</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            <p className="text-[#c47e8c] uppercase tracking-[0.2em] font-bold text-sm">Our Origin</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl text-[#3b2a2a] leading-tight">
              A symphony of <br/> nature and art.
            </h2>
            <div className="w-20 h-1 bg-[#c47e8c] rounded-full"></div>
            <p className="text-lg text-[#9a7e7e] leading-relaxed">
              What started as a small passion project in a tiny apartment has blossomed into a global community of creators and art lovers. We believe that true luxury lies in personalization and the raw beauty of natural elements.
            </p>
            <p className="text-lg text-[#9a7e7e] leading-relaxed">
              We source the finest materials globally to ensure that each custom piece—whether it's personalized resin art, a carefully curated floral bouquet, or a bespoke phone case—tells your unique story with uncompromised elegance.
            </p>
            <button className="flex items-center gap-3 text-[#c47e8c] font-bold uppercase tracking-wider hover:text-[#3b2a2a] transition-colors group mt-8">
              Explore our collection <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-32 bg-[#3b2a2a] relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#c47e8c] rounded-full blur-[100px] opacity-20"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#c47e8c] rounded-full blur-[100px] opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <p className="text-[#c47e8c] uppercase tracking-[0.2em] font-bold text-sm mb-4">Why Choose Us</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl text-white">
              The Craftzone Standard
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: <Heart size={32} />, title: "Artisan Made", desc: "Every piece is crafted entirely by hand with genuine love and dedication to the art." },
              { icon: <Leaf size={32} />, title: "Sustainable", desc: "We use 100% eco-friendly materials and zero-plastic sustainable packaging." },
              { icon: <Shield size={32} />, title: "Heirloom Quality", desc: "Uncompromising quality standards designed to last generations." },
              { icon: <Truck size={32} />, title: "White Glove", desc: "Premium delivery experience, ensuring your art arrives in perfect condition." }
            ].map((value, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: idx * 0.1 }} viewport={{ once: true }}
                className="text-center flex flex-col items-center group"
              >
                <div className="w-20 h-20 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center mb-8 text-[#c47e8c] group-hover:bg-[#c47e8c] group-hover:text-white transition-colors duration-500 shadow-xl backdrop-blur-sm rotate-3 group-hover:-rotate-3">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-[#9a7e7e] leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Founder Section */}
      <div className="py-32 px-6 max-w-7xl mx-auto bg-[#fdf8f4]">
        <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-xl border border-[rgba(180,140,140,0.15)] flex flex-col md:flex-row items-center gap-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#c47e8c]/10 to-transparent rounded-bl-full pointer-events-none"></div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
            className="w-48 h-48 md:w-72 md:h-72 shrink-0 relative"
          >
            <div className="absolute inset-0 bg-[#c47e8c] rounded-full translate-x-4 translate-y-4 opacity-20 blur-xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Creator" 
              className="w-full h-full object-cover rounded-full shadow-2xl relative z-10 border-8 border-white"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }}
          >
            <div className="mb-6">
              <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl text-[#3b2a2a] mb-2">
                Zoe Smith
              </h2>
              <p className="text-[#c47e8c] font-bold uppercase tracking-widest text-sm">Founder & Lead Artisan</p>
            </div>
            <p className="text-[#9a7e7e] text-lg leading-relaxed italic mb-8 relative">
              <span className="absolute -left-6 -top-4 text-6xl text-[#c47e8c]/20 font-serif">"</span>
              My vision for Craftzone was never just about creating products. It was about creating a medium for people to hold onto their favorite memories forever. Every petal placed, every drop of resin poured, is done with the utmost respect for the story it represents.
              <span className="absolute -bottom-8 ml-2 text-6xl text-[#c47e8c]/20 font-serif leading-none">"</span>
            </p>
            <img src="https://upload.wikimedia.org/wikipedia/commons/e/ec/Signature_of_John_Hancock.svg" alt="Signature" className="h-12 opacity-30 invert" style={{ filter: 'brightness(0) sepia(1) hue-rotate(300deg) saturate(1000%)' }} />
          </motion.div>
        </div>
      </div>

      {/* Added length: Instagram / Behind the Scenes Gallery */}
      <div className="py-24 bg-white border-t border-[rgba(180,140,140,0.15)]">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex items-end justify-between">
          <div>
            <p className="text-[#c47e8c] uppercase tracking-[0.2em] font-bold text-sm mb-2">Behind the Scenes</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl md:text-4xl text-[#3b2a2a]">
              Follow our journey
            </h2>
          </div>
          <button className="hidden md:flex text-[#3b2a2a] font-bold hover:text-[#c47e8c] transition-colors gap-2 items-center">
            @bloomcraft_studio <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 md:px-6 max-w-[1400px] mx-auto">
          {[
            "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400&q=80",
            "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?w=400&q=80",
            "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=400&q=80",
            "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=400&q=80"
          ].map((img, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }}
              className="aspect-square bg-gray-100 rounded-2xl overflow-hidden group relative"
            >
              <img src={img} alt={`Behind the scenes at Craftzone, photo ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-[#c47e8c]/0 group-hover:bg-[#c47e8c]/20 transition-colors duration-300 flex items-center justify-center">
                <Heart fill="white" className="text-white opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-300" size={32} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}
