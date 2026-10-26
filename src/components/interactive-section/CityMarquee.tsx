'use client';

import React from 'react';
import { CIUDADES_COLOMBIA } from '@/data/ciudades';

interface CityMarqueeProps {
  selectedCity: string;
  onSelectCity: (cityName: string) => void;
}

export default function CityMarquee({ selectedCity, onSelectCity }: CityMarqueeProps) {
  // Duplicamos la lista para crear un bucle visual continuo e infinito
  const citiesList = [...CIUDADES_COLOMBIA, ...CIUDADES_COLOMBIA];

  const handleCityClick = (cityName: string) => {
    onSelectCity(cityName);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('change-city', { detail: { ciudad: cityName } }));
    }
  };

  return (
    <div className="w-full relative my-6 overflow-hidden select-none">
      {/* Borde tricolor superior inspirado en la bandera de Colombia */}
      <div className="h-1 w-full bg-gradient-to-r from-[#FCD116] via-[#003893] to-[#CE1126]" />

      {/* Contenedor limpio y claro (sin franja oscura de fondo) */}
      <div className="bg-white py-3 relative border-y border-slate-100 shadow-sm overflow-hidden">
        {/* Difuminado lateral transparente sobre fondo blanco */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-l from-white to-transparent z-10" />

        {/* Cinta animada */}
        <div className="cinta-marq-container flex items-center gap-3">
          {citiesList.map((city, idx) => {
            const isSelected = selectedCity.toLowerCase() === city.nombre.toLowerCase();
            return (
              <button
                key={`${city.id}-${idx}`}
                onClick={() => handleCityClick(city.nombre)}
                className={`group flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase transition-all duration-300 cursor-pointer shrink-0 border ${
                  isSelected
                    ? 'bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white border-red-500 shadow-[0_4px_16px_rgba(220,38,38,0.35)] scale-105'
                    : 'bg-white text-slate-700 border-slate-200/90 shadow-sm hover:border-red-500 hover:text-red-700 hover:shadow-md hover:bg-red-50/30'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full transition-transform duration-300 group-hover:scale-125 ${
                    isSelected ? 'bg-[#FCD116] animate-pulse' : 'bg-red-500'
                  }`}
                />
                <span className="font-extrabold">{city.nombre}</span>
                <span
                  className={`text-[10px] font-mono ${
                    isSelected ? 'text-red-100/90' : 'text-slate-400'
                  }`}
                >
                  COL
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Borde tricolor inferior */}
      <div className="h-1 w-full bg-gradient-to-r from-[#CE1126] via-[#003893] to-[#FCD116]" />
    </div>
  );
}
