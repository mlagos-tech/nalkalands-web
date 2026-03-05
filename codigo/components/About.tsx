
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 md:py-40 px-6 bg-[#F9F8F6]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-xs uppercase tracking-[0.4em] text-neutral-400 mb-8 font-semibold">Nuestra Visión</h2>
            <h3 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
              Valorizamos el territorio como un activo de <span className="italic">legado</span>.
            </h3>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 text-neutral-600 leading-relaxed space-y-6 text-lg">
            <p>
              Nalka nace de la necesidad de profesionalizar el corretaje de campos en Chile. No somos una agencia masiva; somos consultores estratégicos que entienden que cada predio rural es un ecosistema único con un potencial específico.
            </p>
            <p>
              Nuestra gestión combina el conocimiento técnico del suelo y el agua con una visión financiera de largo plazo. Ayudamos a nuestros clientes a encontrar tierras con propósito, ya sea para desarrollo agrícola, conservación o refugio familiar.
            </p>
            <div className="pt-8 flex gap-12 text-sm uppercase tracking-widest text-[#1A1A1A] font-bold">
              <div>
                <span className="block text-3xl font-serif mb-2 font-normal">80k+</span>
                Hectáreas gestionadas
              </div>
              <div>
                <span className="block text-3xl font-serif mb-2 font-normal">Confianza</span>
                Nuestra mayor divisa
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
