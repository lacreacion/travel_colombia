'use client';

import React, { useState } from 'react';
import {
  Landmark,
  Compass,
  Sparkles,
  Hotel,
  ChevronDown,
  Layers,
  ArrowRight
} from 'lucide-react';
import { CATEGORIAS_BLOQUE_AQUI } from '@/data/interactivePlacesData';

interface CategoryButtonsProps {
  selectedCity: string;
  onSelectSubcategory: (subcategoria: string, categoriaId: string) => void;
}

export default function CategoryButtons({ selectedCity, onSelectSubcategory }: CategoryButtonsProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'sitio-historico':
        return Landmark;
      case 'caminatas':
        return Compass;
      case 'atractivos':
        return Sparkles;
      case 'alojamiento':
        return Hotel;
      default:
        return Layers;
    }
  };

  const handleCategoryToggle = (id: string) => {
    setActiveCategoryId((prev) => (prev === id ? null : id));
  };

  const activeCategory = CATEGORIAS_BLOQUE_AQUI.find((c) => c.id === activeCategoryId);

  return (
    <section className="w-full max-w-[1550px] mx-auto px-3 sm:px-4 lg:px-6 my-8">
      
      {/* Título dinámico "Aquí en [Ciudad]" */}
      <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200/80 pb-3">
        <div>
          <span className="text-[11px] font-black uppercase tracking-[0.25em] text-red-600 block mb-1">
            EXPLORADOR LOCAL DE DESTINOS
          </span>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900">
            Aquí en <span className="text-red-600 underline decoration-yellow-400 decoration-4 underline-offset-4">{selectedCity}</span>
          </h2>
        </div>
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
          Elige una categoría para desplegar opciones
        </p>
      </div>

      {/* Fila de 4 cajas delgadas con relleno blanco y acento rojo elegante (sin números) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {CATEGORIAS_BLOQUE_AQUI.map((cat) => {
          const Icon = getCategoryIcon(cat.id);
          const isSelected = activeCategoryId === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => handleCategoryToggle(cat.id)}
              className={`group relative py-3.5 px-4 rounded-2xl text-left transition-all duration-300 cursor-pointer overflow-hidden border-2 shadow-sm hover:shadow-lg hover:-translate-y-0.5 bg-white ${
                isSelected
                  ? 'border-red-600 shadow-[0_4px_22px_rgba(220,38,38,0.22)] ring-2 ring-red-500/20'
                  : 'border-slate-200/90 hover:border-red-500 hover:shadow-[0_4px_18px_rgba(220,38,38,0.12)]'
              }`}
            >
              {/* Barra superior delgada con acento rojo / tricolor */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 transition-colors ${
                  isSelected
                    ? 'bg-gradient-to-r from-red-600 via-rose-500 to-yellow-400'
                    : 'bg-transparent group-hover:bg-gradient-to-r group-hover:from-red-500 group-hover:to-yellow-400'
                }`}
              />

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {/* Ícono elegante con fondo rojo suave */}
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isSelected
                        ? 'bg-red-600 text-white shadow-md shadow-red-500/30'
                        : 'bg-red-50 border border-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Textos: título y subcategorías */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          isSelected ? 'bg-red-600 animate-pulse' : 'bg-yellow-400 group-hover:bg-red-500'
                        }`}
                      />
                      <h3
                        className={`text-sm md:text-base font-black uppercase tracking-tight truncate ${
                          isSelected ? 'text-red-700' : 'text-slate-900 group-hover:text-red-600'
                        }`}
                      >
                        {cat.nombre}
                      </h3>
                    </div>
                    <p className="text-[11px] text-slate-500 font-semibold truncate mt-0.5 pl-3">
                      {cat.subcategorias.length} subcategorías
                    </p>
                  </div>
                </div>

                {/* Flecha Chevron */}
                <div className="shrink-0 pl-1">
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      isSelected ? 'rotate-180 text-red-600' : 'text-slate-400 group-hover:text-red-500'
                    }`}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interacción Nivel 1: Fila dinámica de Subcategorías (Delgadas con relleno blanco y acento rojo) */}
      {activeCategory && (
        <div className="mt-5 p-5 md:p-6 rounded-3xl bg-white text-slate-900 border-2 border-red-500/80 shadow-xl animate-in fade-in slide-in-from-top-2 duration-300 relative overflow-hidden">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-slate-100 pb-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-red-600">
                SUBCATEGORÍAS DE {activeCategory.nombre.toUpperCase()}
              </p>
              <h4 className="text-lg md:text-xl font-black uppercase tracking-tight text-slate-900 mt-0.5">
                EXPLORA EN {selectedCity.toUpperCase()}
              </h4>
            </div>
            <span className="text-xs text-slate-400 font-semibold">
              Haz clic en una opción para abrir lugares y detalles
            </span>
          </div>

          {/* Botones delgados con relleno blanco inspirados en la Img 3 */}
          <div className="flex flex-wrap gap-2.5">
            {activeCategory.subcategorias.map((sub) => (
              <button
                key={sub}
                onClick={() => onSelectSubcategory(sub, activeCategory.id)}
                className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white hover:bg-red-50/70 text-slate-800 hover:text-red-700 border-2 border-slate-200 hover:border-red-500 shadow-sm transition-all duration-200 cursor-pointer active:scale-95 hover:shadow-[0_2px_12px_rgba(220,38,38,0.18)]"
              >
                <span className="w-2 h-2 rounded-full bg-yellow-400 group-hover:bg-red-600 group-hover:scale-125 transition-all shrink-0" />
                <span className="text-xs font-black uppercase tracking-wider">{sub}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
