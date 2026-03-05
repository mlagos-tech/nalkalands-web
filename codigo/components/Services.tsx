
import React from 'react';
import { PILLARS } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="servicios" className="py-24 md:py-40 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-xs uppercase tracking-[0.4em] text-neutral-400 mb-4">Lo que hacemos</h2>
          <h3 className="text-4xl md:text-5xl font-serif">Pilares Estratégicos</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200 border border-neutral-200">
          {PILLARS.map((pillar, idx) => (
            <div key={idx} className="bg-white p-12 hover:bg-[#F9F8F6] transition-colors duration-500 group">
              <div className="mb-8 p-3 inline-block bg-neutral-50 group-hover:bg-white transition-colors">
                {pillar.icon}
              </div>
              <h4 className="text-xl font-serif mb-4">{pillar.title}</h4>
              <p className="text-neutral-500 text-sm leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
