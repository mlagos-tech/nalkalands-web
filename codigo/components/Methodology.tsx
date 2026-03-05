
import React from 'react';
import { METHODOLOGY_STEPS } from '../constants';

const Methodology: React.FC = () => {
  return (
    <section id="metodologia" className="py-24 md:py-40 px-6 bg-[#F9F8F6]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-xl">
            <h2 className="text-xs uppercase tracking-[0.4em] text-neutral-400 mb-4">El Proceso</h2>
            <h3 className="text-4xl md:text-5xl font-serif">Metodología de impacto estructural</h3>
          </div>
          <p className="text-neutral-500 max-w-xs text-sm italic">
            "La claridad en el proceso es la mitad del éxito en la ejecución."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {METHODOLOGY_STEPS.map((step, idx) => (
            <div key={idx} className="relative pt-12 border-t border-neutral-300 group">
              <span className="absolute -top-4 left-0 text-5xl font-serif text-neutral-200 group-hover:text-[#1A1A1A] transition-colors duration-500">
                {step.number}
              </span>
              <h4 className="text-xl font-bold mb-4 tracking-tight uppercase text-xs tracking-widest">{step.title}</h4>
              <p className="text-neutral-500 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Methodology;
