'use client';

import React, { useState, useMemo, useEffect } from 'react';
import {
  Hotel,
  Utensils,
  Landmark,
  Sparkles,
  Filter,
  Check,
  RotateCcw,
  Search,
  Compass,
  X,
  ChevronDown
} from 'lucide-react';
import { FilterBusinessItem, fetchCatalogBusinesses } from '@/data/interactivePlacesData';
import FilterResultCard from './FilterResultCard';

interface AdvancedFiltersSectionProps {
  selectedCity: string;
}

type MainTab = 'hoteles' | 'restaurantes' | 'museos_parques' | 'geniales';

export default function AdvancedFiltersSection({ selectedCity }: AdvancedFiltersSectionProps) {
  const [activeTab, setActiveTab] = useState<MainTab>('hoteles');
  const [businesses, setBusinesses] = useState<FilterBusinessItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [isResultsModalOpen, setIsResultsModalOpen] = useState(false);

  // Cargar catálogo de negocios cuando cambia la ciudad
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    fetchCatalogBusinesses(selectedCity)
      .then((data) => {
        if (isMounted) {
          setBusinesses(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [selectedCity]);

  // Manejo de tecla Escape para cerrar el modal de resultados
  useEffect(() => {
    if (!isResultsModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsResultsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isResultsModalOpen]);

  // --- FILTROS PARA HOTELES (A) - MULTISELECCIÓN ---
  const [selectedHotelTypes, setSelectedHotelTypes] = useState<string[]>([]); // 'Hoteles' | 'Airbnb' | 'Hostal' | 'Moteles'
  const [guestsFilter, setGuestsFilter] = useState<number | null>(null);
  const [spaPoolFilter, setSpaPoolFilter] = useState(false);
  const [hotelTopRatedFilter, setHotelTopRatedFilter] = useState(false);
  const [minPrice, setMinPrice] = useState<number | ''>('');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');
  const [petsFilter, setPetsFilter] = useState(false);
  const [acFilter, setAcFilter] = useState(false);
  const [parkingFilter, setParkingFilter] = useState(false);

  // --- FILTROS PARA RESTAURANTES (B) - MULTISELECCIÓN ---
  const [liveMusicFilter, setLiveMusicFilter] = useState(false);
  const [goodViewFilter, setGoodViewFilter] = useState(false);
  const [romanticFilter, setRomanticFilter] = useState(false);
  const [familyFilter, setFamilyFilter] = useState(false);
  const [themedActive, setThemedActive] = useState(false);
  const [selectedThemedList, setSelectedThemedList] = useState<string[]>([]);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [vegetarianFilter, setVegetarianFilter] = useState(false);
  const [typicalFilter, setTypicalFilter] = useState(false);
  const [fastFoodActive, setFastFoodActive] = useState(false);
  const [selectedFastFoodList, setSelectedFastFoodList] = useState<string[]>([]);
  const [restTopRatedFilter, setRestTopRatedFilter] = useState(false);

  // --- FILTROS PARA MUSEOS / PARQUES (C) - MULTISELECCIÓN ---
  const [selectedPlaceTypes, setSelectedPlaceTypes] = useState<string[]>([]); // 'Museos' | 'Parques' | 'Parque Zoológico' | 'Sitios Históricos'
  const [openNowFilter, setOpenNowFilter] = useState(false);
  const [freeFilter, setFreeFilter] = useState(false);

  // --- FILTROS PARA SITIOS GENIALES (D) - MULTISELECCIÓN ---
  const [selectedCoolTypes, setSelectedCoolTypes] = useState<string[]>([]); // 'Bar' | 'Restaurante' | 'Comida' | 'Parque' | 'Museo' | 'Zoológico' | 'Recomendaciones'

  // Función helper para multiselección (toggle)
  const toggleMulti = (list: string[], item: string, setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    if (list.includes(item)) {
      setter(list.filter((x) => x !== item));
    } else {
      setter([...list, item]);
    }
  };

  // Reset general de filtros
  const handleResetFilters = () => {
    setSelectedHotelTypes([]);
    setGuestsFilter(null);
    setSpaPoolFilter(false);
    setHotelTopRatedFilter(false);
    setMinPrice('');
    setMaxPrice('');
    setPetsFilter(false);
    setAcFilter(false);
    setParkingFilter(false);

    setLiveMusicFilter(false);
    setGoodViewFilter(false);
    setRomanticFilter(false);
    setFamilyFilter(false);
    setThemedActive(false);
    setSelectedThemedList([]);
    setSelectedCountries([]);
    setVegetarianFilter(false);
    setTypicalFilter(false);
    setFastFoodActive(false);
    setSelectedFastFoodList([]);
    setRestTopRatedFilter(false);

    setSelectedPlaceTypes([]);
    setOpenNowFilter(false);
    setFreeFilter(false);

    setSelectedCoolTypes([]);
  };

  // Listas de subcategorías requeridas
  const HOTEL_TYPES = ['Hoteles', 'Airbnb', 'Hostal', 'Moteles'];
  const THEMED_OPTIONS = ['Televisiva', 'Musical', 'Terror', 'Fantasía', 'Oriental', 'Circo', 'Animada'];
  const COUNTRY_OPTIONS = ['Italia', 'Japón', 'México', 'Francia', 'Perú', 'China', 'Tailandia', 'España', 'Argentina', 'Colombia', 'India'];
  const FAST_FOOD_OPTIONS = ['Perro caliente', 'Hamburguesa', 'Salchipapa', 'Pollo frito o broaster', 'Empanadas', 'Arepas rellenas', 'Pizza', 'Mazorcada', 'Burritos'];
  const PLACE_TYPES = ['Museos', 'Parques', 'Parque Zoológico', 'Sitios Históricos'];
  const COOL_TYPES = ['Bar', 'Restaurante', 'Comida', 'Parque', 'Museo', 'Zoológico', 'Recomendaciones'];

  // Lógica de filtrado computado con MULTISELECCIÓN
  const filteredResults = useMemo(() => {
    return businesses.filter((item) => {
      // 1. Filtro por categoría principal
      if (item.category !== activeTab) return false;

      // 2. Filtros específicos según pestaña activa
      if (activeTab === 'hoteles') {
        if (selectedHotelTypes.length > 0 && item.hotelType && !selectedHotelTypes.includes(item.hotelType)) return false;
        if (guestsFilter !== null && item.guests && item.guests < guestsFilter) return false;
        if (spaPoolFilter && !item.spaPool) return false;
        if (hotelTopRatedFilter && item.rating < 4.7) return false;
        if (petsFilter && !item.pets) return false;
        if (acFilter && !item.ac) return false;
        if (parkingFilter && !item.parking) return false;
        if (typeof minPrice === 'number' && item.price && item.price < minPrice) return false;
        if (typeof maxPrice === 'number' && item.price && item.price > maxPrice) return false;
        return true;
      }

      if (activeTab === 'restaurantes') {
        if (liveMusicFilter && !item.liveMusic) return false;
        if (goodViewFilter && !item.goodView) return false;
        if (romanticFilter && !item.romantic) return false;
        if (familyFilter && !item.family) return false;
        if (themedActive && selectedThemedList.length > 0 && item.themed && !selectedThemedList.includes(item.themed)) return false;
        if (selectedCountries.length > 0 && item.countrySpecialty && !selectedCountries.includes(item.countrySpecialty)) return false;
        if (vegetarianFilter && !item.vegetarian) return false;
        if (typicalFilter && !item.typical) return false;
        if (fastFoodActive && selectedFastFoodList.length > 0 && item.fastFood && !selectedFastFoodList.includes(item.fastFood)) return false;
        if (restTopRatedFilter && item.rating < 4.7) return false;
        return true;
      }

      if (activeTab === 'museos_parques') {
        if (selectedPlaceTypes.length > 0 && item.placeType && !selectedPlaceTypes.includes(item.placeType)) return false;
        if (openNowFilter && !item.openNow) return false;
        if (freeFilter && !item.free) return false;
        return true;
      }

      if (activeTab === 'geniales') {
        if (selectedCoolTypes.length > 0 && item.coolType && !selectedCoolTypes.includes(item.coolType)) return false;
        return true;
      }

      return true;
    }).sort((a, b) => b.rating - a.rating);
  }, [
    businesses,
    activeTab,
    selectedHotelTypes,
    guestsFilter,
    spaPoolFilter,
    hotelTopRatedFilter,
    minPrice,
    maxPrice,
    petsFilter,
    acFilter,
    parkingFilter,
    liveMusicFilter,
    goodViewFilter,
    romanticFilter,
    familyFilter,
    themedActive,
    selectedThemedList,
    selectedCountries,
    vegetarianFilter,
    typicalFilter,
    fastFoodActive,
    selectedFastFoodList,
    restTopRatedFilter,
    selectedPlaceTypes,
    openNowFilter,
    freeFilter,
    selectedCoolTypes,
  ]);

  const getTabLabel = () => {
    switch (activeTab) {
      case 'hoteles':
        return 'Hoteles y Alojamientos';
      case 'restaurantes':
        return 'Restaurantes y Gastronomía';
      case 'museos_parques':
        return 'Museos, Parques y Cultura';
      case 'geniales':
        return 'Sitios Geniales';
      default:
        return 'Lugares Destacados';
    }
  };

  return (
    <section className="w-full max-w-[1550px] mx-auto px-3 sm:px-4 lg:px-6 my-8">
      
      {/* Caja Principal de Filtros: Contenedor con sutil resplandor orgánico */}
      <div className="bg-white rounded-[2rem] border border-slate-200/90 shadow-[0_0_40px_rgba(167,243,208,0.18),_0_10px_35px_rgba(15,23,42,0.05),_inset_0_1px_1px_rgba(255,255,255,1)] p-4 sm:p-7 mb-6">
        
        {/* Selector de Pestañas Principales: Estilo "Misión" (Degradado Menta ➔ Blanco ➔ Champaña con Borde Menta y Flecha Lila) */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 pb-6 mb-6 border-b border-slate-100">
          {[
            { id: 'hoteles', label: 'Hoteles / Alojamientos', icon: Hotel },
            { id: 'restaurantes', label: 'Restaurantes', icon: Utensils },
            { id: 'museos_parques', label: 'Museos y Parques', icon: Landmark },
            { id: 'geniales', label: 'Sitios Geniales', icon: Sparkles },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <div key={tab.id} className="relative group">
                {/* Halo difuminado suave exterior con tonos menta y champaña */}
                {isSelected && (
                  <span
                    className="absolute -inset-1 rounded-[1.25rem] bg-gradient-to-r from-emerald-300/35 via-white/80 to-amber-200/35 opacity-95 blur-md pointer-events-none transition-all duration-300"
                    aria-hidden="true"
                  />
                )}

                <button
                  onClick={() => {
                    setActiveTab(tab.id as MainTab);
                  }}
                  className={`relative flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-6 py-2.5 sm:py-3.5 rounded-2xl text-[11px] sm:text-xs md:text-sm font-black uppercase tracking-wider transition-all duration-300 cursor-pointer select-none ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#e6f7ef] via-[#ffffff] to-[#fef8e7] text-slate-900 border border-emerald-300/80 ring-1 ring-emerald-400/30 shadow-[0_0_22px_rgba(167,243,208,0.35),_0_6px_18px_rgba(15,23,42,0.06),_inset_0_1px_1px_rgba(255,255,255,1)] scale-[1.02]'
                      : 'bg-white/90 hover:bg-gradient-to-r hover:from-[#e6f7ef]/50 hover:via-white hover:to-[#fef8e7]/40 text-slate-600 hover:text-slate-900 border border-slate-200/80 hover:border-emerald-300/60 shadow-sm hover:shadow-[0_0_18px_rgba(167,243,208,0.25)] hover:-translate-y-0.5'
                  }`}
                >
                  {/* Pastilla del ícono estilo Misión: squircle menta con ícono esmeralda */}
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border transition-all duration-200 ${
                      isSelected
                        ? 'bg-[#ecfdf5] border-emerald-200/80 shadow-[inset_0_1px_1px_rgba(255,255,255,1),_0_1px_2px_rgba(0,0,0,0.04)] text-emerald-600'
                        : 'bg-slate-100/80 border-slate-200 text-slate-500 group-hover:bg-[#ecfdf5] group-hover:text-emerald-600 group-hover:border-emerald-200/80'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>

                  <span>{tab.label}</span>

                  {/* Indicador flecha con toque lila/lavanda estilo Imagen Misión */}
                  <ChevronDown
                    className={`w-3.5 h-3.5 ml-0.5 transition-transform duration-300 ${
                      isSelected ? 'rotate-180 text-violet-500' : 'text-slate-400 group-hover:text-violet-400'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* Cabecera del panel de filtros con botón de reset */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#ecfdf5] flex items-center justify-center border border-emerald-200/80 shadow-[inset_0_1px_1px_rgba(255,255,255,1)]">
              <Filter className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <h3 className="text-xs md:text-sm font-black uppercase tracking-wider text-slate-800">
              Filtros activos para {activeTab === 'hoteles' ? 'Alojamiento' : activeTab === 'restaurantes' ? 'Restaurantes' : activeTab === 'museos_parques' ? 'Cultura y Parques' : 'Sitios Geniales'}
            </h3>
          </div>
          <button
            onClick={handleResetFilters}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-emerald-700 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Limpiar filtros</span>
          </button>
        </div>

        {/* --- A. PANEL DE FILTROS: HOTELES (Multiselección con estilo Misión) --- */}
        {activeTab === 'hoteles' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Tipo de alojamiento (Multiselección) */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <label className="text-xs font-black uppercase text-slate-700 tracking-wide">
                  Tipo de Alojamiento (Multiselección)
                </label>
                {selectedHotelTypes.length > 0 && (
                  <button
                    onClick={() => setSelectedHotelTypes([])}
                    className="text-[11px] font-bold text-slate-500 hover:text-emerald-700 underline cursor-pointer"
                  >
                    Restablecer tipos ({selectedHotelTypes.length} seleccionados)
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedHotelTypes([])}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase transition-all cursor-pointer ${
                    selectedHotelTypes.length === 0
                      ? 'bg-gradient-to-r from-[#e6f7ef] via-[#ffffff] to-[#fef8e7] text-slate-900 border border-emerald-300/80 shadow-[0_0_12px_rgba(167,243,208,0.35),_0_2px_6px_rgba(15,23,42,0.04)] font-black'
                      : 'bg-slate-100/70 hover:bg-slate-200/60 text-slate-600 hover:text-slate-800 border border-transparent'
                  }`}
                >
                  Todos
                </button>
                {HOTEL_TYPES.map((type) => {
                  const isActive = selectedHotelTypes.includes(type);
                  return (
                    <button
                      key={type}
                      onClick={() => toggleMulti(selectedHotelTypes, type, setSelectedHotelTypes)}
                      className={`relative px-4 py-2 rounded-xl text-xs font-extrabold uppercase transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[#e6f7ef] via-[#ffffff] to-[#fef8e7] text-slate-900 border border-emerald-300/80 shadow-[0_0_12px_rgba(167,243,208,0.35),_0_2px_6px_rgba(15,23,42,0.04)] font-black scale-105'
                          : 'bg-slate-100/70 hover:bg-slate-200/60 text-slate-600 hover:text-slate-800 border border-transparent'
                      }`}
                    >
                      {type} {isActive && <span className="text-emerald-600 ml-1">✓</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Checkboxes y switches */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { label: 'Spa o Piscina', active: spaPoolFilter, setter: setSpaPoolFilter },
                { label: 'Mejores calificaciones (4.7+)', active: hotelTopRatedFilter, setter: setHotelTopRatedFilter },
                { label: 'Mascotas (Pet friendly)', active: petsFilter, setter: setPetsFilter },
                { label: 'Aire acondicionado', active: acFilter, setter: setAcFilter },
                { label: 'Parqueadero', active: parkingFilter, setter: setParkingFilter },
              ].map((filterItem) => (
                <button
                  key={filterItem.label}
                  onClick={() => filterItem.setter(!filterItem.active)}
                  className={`p-3 rounded-xl border text-xs font-bold text-left flex items-center justify-between transition-all cursor-pointer ${
                    filterItem.active
                      ? 'bg-gradient-to-r from-[#e6f7ef] via-[#ffffff] to-[#fef8e7] border-emerald-300/80 text-slate-900 shadow-[0_0_12px_rgba(167,243,208,0.3),_0_2px_6px_rgba(15,23,42,0.04)]'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <span className="leading-tight">{filterItem.label}</span>
                  <div
                    className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                      filterItem.active ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs' : 'border-slate-300 bg-white'
                    }`}
                  >
                    {filterItem.active && <Check className="w-3 h-3" />}
                  </div>
                </button>
              ))}

              {/* Cantidad de personas */}
              <div className="p-2 rounded-xl border border-slate-200 bg-white flex flex-col justify-center">
                <span className="text-[10px] font-black uppercase text-slate-400 block mb-1">Capacidad</span>
                <select
                  value={guestsFilter ?? ''}
                  onChange={(e) => setGuestsFilter(e.target.value ? Number(e.target.value) : null)}
                  className="w-full text-xs font-bold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value="">Cualquier cantidad</option>
                  <option value="1">1 persona</option>
                  <option value="2">2 personas</option>
                  <option value="4">4 personas</option>
                  <option value="6">6+ personas</option>
                </select>
              </div>
            </div>

            {/* Rango de precios */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="text-xs font-black uppercase text-slate-700">Rango de precio por noche:</span>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto">
                <input
                  type="number"
                  placeholder="Mínimo (COP)"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value ? Number(e.target.value) : '')}
                  className="w-full sm:w-36 text-xs px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-300"
                />
                <span className="text-slate-400 hidden sm:inline">-</span>
                <input
                  type="number"
                  placeholder="Máximo (COP)"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : '')}
                  className="w-full sm:w-36 text-xs px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-300"
                />
              </div>
            </div>
          </div>
        )}

        {/* --- B. PANEL DE FILTROS: RESTAURANTES (Multiselección con estilo Misión) --- */}
        {activeTab === 'restaurantes' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Filtros principales de restaurante */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { label: 'Música en vivo', active: liveMusicFilter, setter: setLiveMusicFilter },
                { label: 'Buena vista', active: goodViewFilter, setter: setGoodViewFilter },
                { label: 'Románticos', active: romanticFilter, setter: setRomanticFilter },
                { label: 'Familiares', active: familyFilter, setter: setFamilyFilter },
                { label: 'Vegetarianos', active: vegetarianFilter, setter: setVegetarianFilter },
                { label: 'Comida típica', active: typicalFilter, setter: setTypicalFilter },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => item.setter(!item.active)}
                  className={`p-3 rounded-xl border text-xs font-bold text-left flex items-center justify-between transition-all cursor-pointer ${
                    item.active
                      ? 'bg-gradient-to-r from-[#e6f7ef] via-[#ffffff] to-[#fef8e7] border-emerald-300/80 text-slate-900 shadow-[0_0_12px_rgba(167,243,208,0.3),_0_2px_6px_rgba(15,23,42,0.04)]'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <span className="leading-tight">{item.label}</span>
                  <div
                    className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                      item.active ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs' : 'border-slate-300 bg-white'
                    }`}
                  >
                    {item.active && <Check className="w-3 h-3" />}
                  </div>
                </button>
              ))}
            </div>

            {/* Selector de Especialidad según País (Multiselección) */}
            <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200">
              <div className="flex items-center justify-between mb-2.5">
                <label className="text-xs font-black uppercase text-slate-800 tracking-wide">
                  Especialidad gastronómica según país (en {selectedCity}) - Multiselección
                </label>
                {selectedCountries.length > 0 && (
                  <button
                    onClick={() => setSelectedCountries([])}
                    className="text-[11px] font-bold text-slate-500 hover:text-emerald-700 underline cursor-pointer"
                  >
                    Quitar filtro país ({selectedCountries.length} activos)
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {COUNTRY_OPTIONS.map((country) => {
                  const isActive = selectedCountries.includes(country);
                  return (
                    <button
                      key={country}
                      onClick={() => toggleMulti(selectedCountries, country, setSelectedCountries)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[#e6f7ef] via-[#ffffff] to-[#fef8e7] text-slate-900 border border-emerald-300/80 shadow-[0_0_10px_rgba(167,243,208,0.35),_0_2px_4px_rgba(0,0,0,0.04)] scale-105 font-black'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {country} {isActive && <span className="text-emerald-600 ml-1">✓</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Temática con sublista desplegable (Multiselección) */}
            <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => {
                    setThemedActive(!themedActive);
                    if (themedActive) setSelectedThemedList([]);
                  }}
                  className={`flex items-center gap-2 text-xs font-black uppercase tracking-wider cursor-pointer ${
                    themedActive ? 'text-slate-900' : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded flex items-center justify-center border ${
                      themedActive ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs' : 'border-slate-300 bg-white'
                    }`}
                  >
                    {themedActive && <Check className="w-3 h-3" />}
                  </div>
                  <span>Filtro por Temática (Desplegar)</span>
                </button>
                {selectedThemedList.length > 0 && (
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                    Activo: {selectedThemedList.join(', ')}
                  </span>
                )}
              </div>

              {themedActive && (
                <div className="mt-3 pt-3 border-t border-slate-200 flex flex-wrap gap-2 animate-in fade-in duration-200">
                  {THEMED_OPTIONS.map((th) => {
                    const isThActive = selectedThemedList.includes(th);
                    return (
                      <button
                        key={th}
                        onClick={() => toggleMulti(selectedThemedList, th, setSelectedThemedList)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all cursor-pointer ${
                          isThActive
                            ? 'bg-gradient-to-r from-[#e6f7ef] via-[#ffffff] to-[#fef8e7] text-slate-900 border border-emerald-300/80 shadow-[0_0_10px_rgba(167,243,208,0.35),_0_2px_4px_rgba(0,0,0,0.04)] font-black scale-105'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {th} {isThActive && <span className="text-emerald-600 ml-1">✓</span>}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Comida rápida con sublista desplegable (Multiselección) */}
            <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => {
                    setFastFoodActive(!fastFoodActive);
                    if (fastFoodActive) setSelectedFastFoodList([]);
                  }}
                  className={`flex items-center gap-2 text-xs font-black uppercase tracking-wider cursor-pointer ${
                    fastFoodActive ? 'text-slate-900' : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded flex items-center justify-center border ${
                      fastFoodActive ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs' : 'border-slate-300 bg-white'
                    }`}
                  >
                    {fastFoodActive && <Check className="w-3 h-3" />}
                  </div>
                  <span>Filtro por Comida Rápida (Desplegar opciones)</span>
                </button>
                {selectedFastFoodList.length > 0 && (
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                    Activo: {selectedFastFoodList.join(', ')}
                  </span>
                )}
              </div>

              {fastFoodActive && (
                <div className="mt-3 pt-3 border-t border-slate-200 flex flex-wrap gap-2 animate-in fade-in duration-200">
                  {FAST_FOOD_OPTIONS.map((ff) => {
                    const isFfActive = selectedFastFoodList.includes(ff);
                    return (
                      <button
                        key={ff}
                        onClick={() => toggleMulti(selectedFastFoodList, ff, setSelectedFastFoodList)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all cursor-pointer ${
                          isFfActive
                            ? 'bg-gradient-to-r from-[#e6f7ef] via-[#ffffff] to-[#fef8e7] text-slate-900 border border-emerald-300/80 shadow-[0_0_10px_rgba(167,243,208,0.35),_0_2px_4px_rgba(0,0,0,0.04)] font-black scale-105'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {ff} {isFfActive && <span className="text-emerald-600 ml-1">✓</span>}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- C. PANEL DE FILTROS: MUSEOS, PARQUES (Multiselección con estilo Misión) --- */}
        {activeTab === 'museos_parques' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-in fade-in duration-200">
            {/* Lado izquierdo: filtros de Abierto ahora y Sin cobro */}
            <div className="md:col-span-4 p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-4">
              <h4 className="text-xs font-black uppercase text-slate-800 tracking-wider">
                Filtros de acceso
              </h4>
              <div className="space-y-2.5">
                {[
                  { label: 'Abierto (Ahora)', active: openNowFilter, setter: setOpenNowFilter },
                  { label: 'Sin cobro (Entrada gratuita)', active: freeFilter, setter: setFreeFilter },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => item.setter(!item.active)}
                    className={`w-full p-3.5 rounded-xl border text-xs font-black uppercase flex items-center justify-between transition-all cursor-pointer ${
                      item.active
                        ? 'bg-gradient-to-r from-[#e6f7ef] via-[#ffffff] to-[#fef8e7] border-emerald-300/80 text-slate-900 shadow-[0_0_12px_rgba(167,243,208,0.3),_0_2px_6px_rgba(15,23,42,0.04)]'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <span>{item.label}</span>
                    <div
                      className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                        item.active ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs' : 'border-slate-300 bg-white'
                      }`}
                    >
                      {item.active && <Check className="w-3 h-3" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Lado derecho: selector de subtipo (Multiselección) */}
            <div className="md:col-span-8 p-5 rounded-2xl bg-white border border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-black uppercase text-slate-800 tracking-wider">
                  Seleccionar tipo de sitio (Multiselección)
                </h4>
                {selectedPlaceTypes.length > 0 && (
                  <button
                    onClick={() => setSelectedPlaceTypes([])}
                    className="text-[11px] font-bold text-slate-500 hover:text-emerald-700 underline cursor-pointer"
                  >
                    Restablecer tipos ({selectedPlaceTypes.length} seleccionados)
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => setSelectedPlaceTypes([])}
                  className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wide transition-all cursor-pointer ${
                    selectedPlaceTypes.length === 0
                      ? 'bg-gradient-to-r from-[#e6f7ef] via-[#ffffff] to-[#fef8e7] text-slate-900 border border-emerald-300/80 shadow-[0_0_12px_rgba(167,243,208,0.35),_0_2px_6px_rgba(15,23,42,0.04)]'
                      : 'bg-slate-100/70 text-slate-700 hover:bg-slate-200/60'
                  }`}
                >
                  Todos
                </button>
                {PLACE_TYPES.map((pType) => {
                  const isPActive = selectedPlaceTypes.includes(pType);
                  return (
                    <button
                      key={pType}
                      onClick={() => toggleMulti(selectedPlaceTypes, pType, setSelectedPlaceTypes)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wide transition-all cursor-pointer ${
                        isPActive
                          ? 'bg-gradient-to-r from-[#e6f7ef] via-[#ffffff] to-[#fef8e7] text-slate-900 border border-emerald-300/80 shadow-[0_0_12px_rgba(167,243,208,0.35),_0_2px_6px_rgba(15,23,42,0.04)] scale-105'
                          : 'bg-slate-100/70 text-slate-700 hover:bg-slate-200/60'
                      }`}
                    >
                      {pType} {isPActive && <span className="text-emerald-600 ml-1">✓</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* --- D. PANEL DE FILTROS: SITIOS GENIALES (Multiselección con estilo Misión) --- */}
        {activeTab === 'geniales' && (
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200 animate-in fade-in duration-200">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-black uppercase text-slate-800 tracking-wider">
                Filtrar Sitios Geniales por categoría (Multiselección)
              </h4>
              {selectedCoolTypes.length > 0 && (
                <button
                  onClick={() => setSelectedCoolTypes([])}
                  className="text-[11px] font-bold text-slate-500 hover:text-emerald-700 underline cursor-pointer"
                >
                  Restablecer categorías ({selectedCoolTypes.length} seleccionadas)
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCoolTypes([])}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase transition-all cursor-pointer ${
                  selectedCoolTypes.length === 0
                    ? 'bg-gradient-to-r from-[#e6f7ef] via-[#ffffff] to-[#fef8e7] text-slate-900 border border-emerald-300/80 shadow-[0_0_12px_rgba(167,243,208,0.35),_0_2px_6px_rgba(15,23,42,0.04)] font-black'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Todos los Geniales
              </button>
              {COOL_TYPES.map((cType) => {
                const isCActive = selectedCoolTypes.includes(cType);
                return (
                  <button
                    key={cType}
                    onClick={() => toggleMulti(selectedCoolTypes, cType, setSelectedCoolTypes)}
                    className={`px-4 py-2 rounded-xl text-xs font-black uppercase transition-all cursor-pointer ${
                      isCActive
                        ? 'bg-gradient-to-r from-[#e6f7ef] via-[#ffffff] to-[#fef8e7] text-slate-900 border border-emerald-300/80 shadow-[0_0_12px_rgba(167,243,208,0.35),_0_2px_6px_rgba(15,23,42,0.04)] font-black scale-105'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {cType} {isCActive && <span className="text-emerald-600 ml-1">✓</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* --- BOTÓN DE BUSCAR: Con el degradado Menta ➔ Blanco ➔ Champaña y flecha/acento lila --- */}
        <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs font-bold text-slate-500 uppercase tracking-wide">
            <div className="w-6 h-6 rounded-lg bg-[#ecfdf5] flex items-center justify-center border border-emerald-200/80 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <span>
              {filteredResults.length} {filteredResults.length === 1 ? 'resultado listo para consultar' : 'resultados listos para consultar'} en <strong className="text-slate-800">{selectedCity}</strong>
            </span>
          </div>

          <div className="relative group w-full sm:w-auto">
            {/* Halo difuminado suave exterior */}
            <span
              className="absolute -inset-1 rounded-[1.25rem] bg-gradient-to-r from-emerald-300/40 via-white to-amber-200/35 opacity-95 blur-md pointer-events-none transition-all duration-300 group-hover:blur-lg"
              aria-hidden="true"
            />

            <button
              onClick={() => setIsResultsModalOpen(true)}
              className="relative w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#e6f7ef] via-[#ffffff] to-[#fef8e7] hover:from-[#dcf4e8] hover:to-[#fef2dc] text-slate-900 font-black uppercase text-xs md:text-sm tracking-wider border border-emerald-300/80 ring-1 ring-emerald-400/30 shadow-[0_0_26px_rgba(167,243,208,0.4),_0_6px_20px_rgba(15,23,42,0.07),_inset_0_1px_1px_rgba(255,255,255,1)] hover:shadow-[0_0_34px_rgba(167,243,208,0.5),_0_8px_25px_rgba(15,23,42,0.1)] transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer active:scale-95 select-none"
            >
              <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                <Search className="w-3.5 h-3.5" />
              </div>
              <span>BUSCAR RESULTADOS</span>
              <span className="bg-violet-600 text-white px-2.5 py-0.5 rounded-full text-[11px] font-black shadow-xs">
                {filteredResults.length}
              </span>
            </button>
          </div>
        </div>

      </div>

      {/* --- VENTANA / MODAL DE RESULTADOS --- */}
      {isResultsModalOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-7xl rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[92vh] border border-slate-200 animate-in zoom-in-95 duration-200 relative">
            
            {/* Cabecera (Header): Degradado rojo elegante coincidente con las modales de la app */}
            <div className="px-5 sm:px-6 py-4 sm:py-5 bg-gradient-to-r from-red-700 via-rose-500 to-red-800 text-white flex items-center justify-between shrink-0 shadow-md relative">
              <div>
                <p className="text-[10px] md:text-xs font-black tracking-[0.25em] uppercase text-rose-200 drop-shadow">
                  {selectedCity} · RESULTADOS DE BASE DE DATOS
                </p>
                <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight drop-shadow-md text-white mt-0.5 flex items-center gap-2.5">
                  <span>{getTabLabel()}</span>
                  <span className="text-xs bg-white/20 text-white px-2.5 py-0.5 rounded-full font-black">
                    {filteredResults.length} {filteredResults.length === 1 ? 'sitio' : 'sitios'}
                  </span>
                </h2>
              </div>

              <button
                onClick={() => setIsResultsModalOpen(false)}
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-all duration-200 hover:rotate-90 cursor-pointer shadow-sm"
                aria-label="Cerrar resultados"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Barra secundaria con opción de volver a ajustar filtros */}
            <div className="bg-slate-50 px-4 sm:px-6 py-2.5 sm:py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 shrink-0">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                Mostrando sitios en {selectedCity} ordenados por mejores calificaciones y recomendaciones
              </span>
              <button
                onClick={() => setIsResultsModalOpen(false)}
                className="text-xs font-black uppercase text-red-600 hover:text-red-700 flex items-center gap-1.5 cursor-pointer"
              >
                <Filter className="w-3.5 h-3.5" />
                <span>Modificar filtros</span>
              </button>
            </div>

            {/* Cuerpo del Modal: Grilla de resultados (Imágenes 4 y 5) */}
            <div className="p-3.5 sm:p-6 overflow-y-auto flex-1 bg-slate-100/70">
              {loading ? (
                <div className="p-16 text-center bg-white rounded-3xl border border-slate-200">
                  <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Consultando registros...</p>
                </div>
              ) : filteredResults.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {filteredResults.map((item) => (
                    <FilterResultCard key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-3 my-8">
                  <Compass className="w-12 h-12 text-slate-300 mx-auto" />
                  <h4 className="text-base font-black uppercase text-slate-700">No encontramos sitios con esos filtros exactos</h4>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    Prueba limpiando algunos filtros o cambiando de categoría para descubrir más lugares en {selectedCity}.
                  </p>
                  <div className="pt-2 flex justify-center gap-3">
                    <button
                      onClick={handleResetFilters}
                      className="px-5 py-2.5 rounded-xl bg-slate-200 text-slate-800 text-xs font-black uppercase tracking-wider hover:bg-slate-300 transition-colors cursor-pointer"
                    >
                      Restablecer Filtros
                    </button>
                    <button
                      onClick={() => setIsResultsModalOpen(false)}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-black uppercase tracking-wider hover:bg-emerald-700 transition-colors cursor-pointer shadow-md"
                    >
                      Ajustar Filtros
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
