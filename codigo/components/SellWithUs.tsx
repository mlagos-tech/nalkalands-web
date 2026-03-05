
import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const SellWithUs: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="vende" className="py-24 md:py-40 px-6 bg-[#1A1A1A] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          <div className="order-2 lg:order-1 relative aspect-square overflow-hidden bg-[#2A2A24]">
            {!imageError ? (
              <img 
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop" 
                alt="Legado de la tierra" 
                className="w-full h-full object-cover grayscale opacity-50"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full bg-[#2A2A24]" />
            )}
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="text-xs uppercase tracking-[0.4em] text-neutral-500 mb-8 font-semibold">Venda su Campo</h2>
            <h3 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
              Honramos la historia de su <span className="italic">propiedad</span>.
            </h3>
            <p className="text-neutral-400 text-lg mb-10 leading-relaxed">
              Vender un campo es mucho más que una transacción comercial; es el traspaso de un legado. En Nalka, nos especializamos en encontrar al comprador que no solo valore el precio, sino el propósito de su tierra.
            </p>
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <span className="text-neutral-500 font-serif italic text-xl">a.</span>
                <p className="text-sm">Valorización basada en potencial productivo y de conservación real.</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-neutral-500 font-serif italic text-xl">b.</span>
                <p className="text-sm">Red de inversionistas privados de alta gama, nacionales e internacionales.</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-neutral-500 font-serif italic text-xl">c.</span>
                <p className="text-sm">Marketing editorial y audiovisual de alto impacto emocional.</p>
              </div>
            </div>
            <a 
              href="#contacto" 
              className="inline-flex items-center gap-4 group text-xs uppercase tracking-widest border border-white/20 px-10 py-5 hover:bg-white hover:text-black transition-all"
            >
              Postular mi propiedad
              <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SellWithUs;
