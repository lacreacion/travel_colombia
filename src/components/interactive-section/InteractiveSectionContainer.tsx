'use client';

import React, { useState } from 'react';
import CityMarquee from './CityMarquee';
import CategoryButtons from './CategoryButtons';
import SubcategoryPlaceModal from './SubcategoryPlaceModal';
import AdvancedFiltersSection from './AdvancedFiltersSection';
import { getPlacesForSubcategory, SubcategoryPlace } from '@/data/interactivePlacesData';

interface InteractiveSectionProps {
  selectedCity: string;
  onCityChange: (city: string) => void;
}

export default function InteractiveSectionContainer({
  selectedCity,
  onCityChange,
}: InteractiveSectionProps) {
  // Estado para el modal de subcategorías (Requerimiento 3)
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSubcategory, setActiveSubcategory] = useState<string>('');
  const [modalPlaces, setModalPlaces] = useState<SubcategoryPlace[]>([]);

  const handleSelectSubcategory = (subcategoria: string) => {
    setActiveSubcategory(subcategoria);
    const places = getPlacesForSubcategory(subcategoria, selectedCity);
    setModalPlaces(places);
    setModalOpen(true);
  };

  return (
    <div className="w-full flex flex-col items-center">
      
      {/* 1. BANNER EN MOVIMIENTO (MARQUEE) DE CIUDADES */}
      <CityMarquee
        selectedCity={selectedCity}
        onSelectCity={onCityChange}
      />

      {/* 2. BLOQUE "AQUÍ EN [CIUDAD]" Y CAJAS DE CATEGORÍAS */}
      <CategoryButtons
        selectedCity={selectedCity}
        onSelectSubcategory={handleSelectSubcategory}
      />

      {/* 3. MODAL VISTA 1 & VISTA 2 */}
      <SubcategoryPlaceModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        subcategoria={activeSubcategory}
        ciudad={selectedCity}
        places={modalPlaces}
      />

      {/* 4 & 5. SECCIÓN DE FILTROS AVANZADOS Y RESULTADOS DE BASE DE DATOS */}
      <AdvancedFiltersSection
        selectedCity={selectedCity}
      />

    </div>
  );
}

