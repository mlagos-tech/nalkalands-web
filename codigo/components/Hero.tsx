
import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#1A1A1A]">
      <div className="absolute inset-0 z-0">
        {!imageError ? (
          <img 
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070&auto=format&fit=crop" 
            alt="Paisaje Rural Nalka" 
            className="w-full h-full object-cover opacity-60 transition-transform duration-[10000ms] scale-110"
            style={{ transform: loaded ? 'scale(1)' : 'scale(1.15)' }}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-[#2A2A24]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#1A1A1A]/70"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <span className={`inline-block mb-6 text-[10px] uppercase tracking-[0.5em] transition-all duration-1000 delay-300 font-medium ${loaded ? 'opacity-100' : 'opacity-0 translate-y-4'}`}>
          Corretaje Boutique de Campos
        </span>
        <h1 className={`text-5xl md:text-8xl font-serif mb-10 leading-[1.1] transition-all duration-1000 delay-500 ${loaded ? 'opacity-100' : 'opacity-0 translate-y-8'}`}>
          Estrategia que <br /> habita la <span className="italic">tierra</span>
        </h1>
        <div className={`flex flex-col md:flex-row items-center justify-center gap-6 transition-all duration-1000 delay-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
          <a 
            href="#propiedades" 
            className="group flex items-center gap-3 px-12 py-4 bg-white text-[#1A1A1A] font-medium hover:bg-[#F9F8F6] transition-all tracking-wider text-xs uppercase"
          >
            Ver Propiedades
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
