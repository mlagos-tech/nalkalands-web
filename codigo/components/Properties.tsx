
import React, { useState } from 'react';
import { FEATURED_PROPERTIES } from '../constants';
import { Maximize2, Calendar } from 'lucide-react';

const PropertyImage: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [error, setError] = useState(false);

  return (
    <div className="relative aspect-[4/5] overflow-hidden mb-6 bg-[#E8E4D9]">
      {!error ? (
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          onError={() => setError(true)}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-[10px] uppercase tracking-widest text-neutral-400 font-serif italic">
          Vista no disponible
        </div>
      )}
    </div>
  );
};

const Properties: React.FC = () => {
  return (
    <section id="propiedades" className="py-24 md:py-40 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-xs uppercase tracking-[0.4em] text-neutral-400 mb-4 font-semibold">Catálogo Curado</h2>
            <h3 className="text-4xl md:text-5xl font-serif">Campos Disponibles</h3>
          </div>
          <a href="#contacto" className="text-xs uppercase tracking-widest border-b border-neutral-300 pb-1 hover:border-black transition-all">
            Ver catálogo completo
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {FEATURED_PROPERTIES.map((prop) => (
            <div key={prop.id} className="group cursor-pointer">
              <div className="relative">
                <PropertyImage src={prop.image} alt={prop.name} />
                <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-[10px] uppercase tracking-widest font-bold">
                  {prop.tag}
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xl font-serif mb-1">{prop.name}</h4>
                  <p className="text-neutral-500 text-sm tracking-wide uppercase">{prop.location} — {prop.size}</p>
                </div>
              </div>
              <div className="mt-6 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="flex items-center gap-2 text-[10px] uppercase tracking-tighter border border-black px-4 py-2 hover:bg-black hover:text-white transition-all">
                  <Maximize2 size={12} /> Detalles
                </button>
                <a href="#contacto" className="flex items-center gap-2 text-[10px] uppercase tracking-tighter bg-[#1A1A1A] text-white px-4 py-2 hover:bg-neutral-700 transition-all">
                  <Calendar size={12} /> Agendar Visita
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Properties;
