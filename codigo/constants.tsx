
import React from 'react';
import { Map, TreePine, Landmark, Compass } from 'lucide-react';
import { Pillar, Step, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Visión', href: '#sobre' },
  { label: 'Propiedades', href: '#propiedades' },
  { label: 'Vende con Nalka', href: '#vende' },
  { label: 'Contacto', href: '#contacto' },
];

export const PILLARS: Pillar[] = [
  {
    title: 'Corretaje de Campos',
    description: 'Intermediación especializada en predios agrícolas, forestales y de conservación.',
    icon: <TreePine className="w-5 h-5 stroke-[1]" />,
  },
  {
    title: 'Gestión Territorial',
    description: 'Análisis de títulos, derechos de agua y factibilidad legal para asegurar tu inversión.',
    icon: <Map className="w-5 h-5 stroke-[1]" />,
  },
  {
    title: 'Inversión Rural',
    description: 'Estructuración de carteras de tierra con visión de plusvalía y preservación de patrimonio.',
    icon: <Landmark className="w-5 h-5 stroke-[1]" />,
  },
  {
    title: 'Asesoría en Terreno',
    description: 'Acompañamiento técnico y estratégico en la selección y evaluación de activos rurales.',
    icon: <Compass className="w-5 h-5 stroke-[1]" />,
  }
];

export const METHODOLOGY_STEPS: Step[] = [
  {
    number: '01',
    title: 'Evaluación',
    description: 'Visitamos el predio para entender su topografía, recursos hídricos y valor real.',
  },
  {
    number: '02',
    title: 'Curatoría',
    description: 'Preparamos un expediente técnico y visual que resalte el carácter único de la tierra.',
  },
  {
    number: '03',
    title: 'Estrategia',
    description: 'Posicionamos la propiedad ante nuestra red de inversionistas calificados.',
  },
  {
    number: '04',
    title: 'Cierre',
    description: 'Acompañamos todo el proceso legal hasta la entrega del legado a su nuevo dueño.',
  }
];

export const FEATURED_PROPERTIES = [
  {
    id: 1,
    name: "Reserva del Valle Alto",
    location: "Patagonia, Chile",
    size: "450 ha.",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1000&auto=format&fit=crop",
    tag: "Conservación"
  },
  {
    id: 2,
    name: "Fundo Los Boldos",
    location: "Valle Central",
    size: "120 ha.",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1000&auto=format&fit=crop",
    tag: "Agrícola"
  },
  {
    id: 3,
    name: "Estancia El Condor",
    location: "Región de los Lagos",
    size: "890 ha.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000&auto=format&fit=crop",
    tag: "Mixto"
  }
];
