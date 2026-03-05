
import React from 'react';
import { Linkedin, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-24">
          <div className="text-4xl font-serif font-bold tracking-widest uppercase">
            Nalka
          </div>
          <div className="flex flex-wrap gap-8 text-[10px] uppercase tracking-[0.2em] text-neutral-400">
            <a href="#sobre" className="hover:text-white transition-colors">Sobre Nalka</a>
            <a href="#servicios" className="hover:text-white transition-colors">Servicios</a>
            <a href="#metodologia" className="hover:text-white transition-colors">Metodología</a>
            <a href="#contacto" className="hover:text-white transition-colors">Contacto</a>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-neutral-400 transition-colors"><Linkedin size={20} strokeWidth={1.5} /></a>
            <a href="#" className="hover:text-neutral-400 transition-colors"><Instagram size={20} strokeWidth={1.5} /></a>
            <a href="#" className="hover:text-neutral-400 transition-colors"><Twitter size={20} strokeWidth={1.5} /></a>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] text-neutral-600">
          <p>© {new Date().getFullYear()} Nalka Estrategia Estructural. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-neutral-400 transition-colors">Política de Privacidad</a>
            <a href="#" className="hover:text-neutral-400 transition-colors">Términos y Condiciones</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
