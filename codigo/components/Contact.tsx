
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contacto" className="py-24 md:py-40 px-6 bg-nalka-sand text-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div>
            <h2 className="text-xs uppercase tracking-[0.4em] text-neutral-400 mb-8 font-semibold">Conversemos</h2>
            <h3 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">
              El primer paso hacia <span className="italic">el terreno</span>.
            </h3>
            <p className="text-neutral-600 text-lg mb-12 max-w-md">
              Ya sea que busque invertir en la calma del sur o desee confiar la venta de su patrimonio rural, estamos aquí para asesorarlo.
            </p>
            <div className="space-y-6 text-sm tracking-widest uppercase text-neutral-500">
              <div>
                <span className="block text-black mb-1">Email</span>
                <p>proyectos@nalka.cl</p>
              </div>
              <div>
                <span className="block text-black mb-1">Teléfono</span>
                <p>+56 9 8765 4321</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-14 border border-nalka-earth shadow-sm">
            <h4 className="text-xl font-serif mb-8">Formulario de Interés</h4>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-neutral-400">Nombre</label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-b border-neutral-200 py-2 focus:border-black outline-none transition-all text-sm" 
                    placeholder="Su nombre completo"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-neutral-400">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-transparent border-b border-neutral-200 py-2 focus:border-black outline-none transition-all text-sm" 
                    placeholder="email@ejemplo.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-neutral-400">¿Cómo podemos ayudarle?</label>
                <select className="w-full bg-transparent border-b border-neutral-200 py-3 focus:border-black outline-none transition-all text-sm appearance-none cursor-pointer">
                  <option>Deseo comprar un campo / Invertir</option>
                  <option>Quiero vender mi propiedad con Nalka</option>
                  <option>Agendar visita a propiedad del catálogo</option>
                  <option>Consultoría estratégica territorial</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-neutral-400">Mensaje</label>
                <textarea 
                  rows={3} 
                  className="w-full bg-transparent border-b border-neutral-200 py-2 focus:border-black outline-none transition-all resize-none text-sm" 
                  placeholder="Describa brevemente su requerimiento o el predio..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full py-5 bg-[#1A1A1A] text-white font-bold uppercase text-[10px] tracking-[0.4em] hover:bg-neutral-800 transition-all mt-4"
              >
                Enviar Solicitud
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
