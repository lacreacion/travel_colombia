'use client';
import { useEffect, useRef, useState } from 'react';
import { Compass, Search, ChevronDown, MapPin, X, Heart, Navigation, ArrowUpRight, CarFront, BusFront, Globe, MapPinned, Building2, Utensils, Check } from 'lucide-react';
import { SiFacebook, SiInstagram } from 'react-icons/si';
import { useLanguage } from './LanguageProvider';
import RouteMapPreview, { ROUTE_ORIGIN, type RouteCoordinate, type RouteState } from './RouteMapPreview';
import { CIUDADES_COLOMBIA } from '@/data/ciudades';
import {
  isPlaceSaved,
  isPlaceInRoute,
  toggleSavedPlace,
  toggleSavedRoute,
} from '@/lib/savedPlaces';

interface BusinessExample {
  name: string;
  type: string;
  description: string;
  position: { top: string; left: string };
  coordinates?: RouteCoordinate;
}

const BUSINESS_EXAMPLES: Record<string, BusinessExample[]> = {
  "Bogotá": [
    {
      name: 'Hotel Casa de La Vega',
      type: 'Hotel',
      description: 'Hotel boutique con desayuno incluido y excelente ubicación.',
      position: { top: '34%', left: '52%' },
      coordinates: { latitude: 4.5986856, longitude: -74.0714961 }
    },
    {
      name: 'Restaurante El Chato',
      type: 'Restaurante',
      description: 'Cocina local con ambiente cálido y servicio atento.',
      position: { top: '62%', left: '38%' }
    }
  ],
  "Barranquilla": [
    {
      name: 'Hotel Caribe del Sol',
      type: 'Hotel',
      description: 'Establecimiento moderno a pocos minutos del centro.',
      position: { top: '42%', left: '55%' }
    },
    {
      name: 'Café del Mar',
      type: 'Restaurante',
      description: 'Espacio ideal para cenas relajadas y música en vivo.',
      position: { top: '68%', left: '44%' }
    }
  ],
  "Cartagena": [
    {
      name: 'Hotel Plaza del Mar',
      type: 'Hotel',
      description: 'Vista al mar y atención personalizada en el centro histórico.',
      position: { top: '36%', left: '46%' }
    },
    {
      name: 'La Cueva del Sabor',
      type: 'Restaurante',
      description: 'Platos tradicionales con ambiente colonial muy auténtico.',
      position: { top: '60%', left: '62%' }
    }
  ],
  "Medellín": [
    {
      name: 'Hotel Primavera',
      type: 'Hotel',
      description: 'Estancia cómoda cerca de avenidas principales y zonas turísticas.',
      position: { top: '40%', left: '52%' }
    },
    {
      name: 'Bistro del Valle',
      type: 'Restaurante',
      description: 'Ambiente acogedor y cocina de autor con toque local.',
      position: { top: '63%', left: '38%' }
    }
  ]
};

interface Props {
  radius: string; setRadius: (v: string) => void;
  selectedCity: string; onCityChange: (v: string) => void;
}

export default function FiltersSesion3({ radius, setRadius, selectedCity, onCityChange }: Props) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  const [isBusinessListOpen, setIsBusinessListOpen] = useState(false);
  const [selectedBusiness, setSelectedBusiness] = useState(BUSINESS_EXAMPLES[selectedCity]?.[0] || BUSINESS_EXAMPLES["Bogotá"][0]);
  const [routeState, setRouteState] = useState<RouteState>({ status: 'loading', route: null, message: 'Calculando ruta...' });
  const [activeAction, setActiveAction] = useState<'save' | 'route' | 'social' | 'transport' | null>(null);
  const [saved, setSaved] = useState(false);
  const [routeSaved, setRouteSaved] = useState(false);
  const currentBusinessId = `business-${selectedCity}-${selectedBusiness.name}`;

  useEffect(() => {
    setSaved(isPlaceSaved(currentBusinessId));
    setRouteSaved(isPlaceInRoute(currentBusinessId));
  }, [currentBusinessId]);

  useEffect(() => {
    const handleSaved = () => setSaved(isPlaceSaved(currentBusinessId));
    const handleRoutes = () => setRouteSaved(isPlaceInRoute(currentBusinessId));
    window.addEventListener('saved-places-changed', handleSaved);
    window.addEventListener('saved-routes-changed', handleRoutes);
    return () => {
      window.removeEventListener('saved-places-changed', handleSaved);
      window.removeEventListener('saved-routes-changed', handleRoutes);
    };
  }, [currentBusinessId]);

  const handleToggleBusinessSave = () => {
    const newState = toggleSavedPlace({
      id: currentBusinessId,
      title: selectedBusiness.name,
      category: selectedBusiness.type,
      city: selectedCity,
      description: selectedBusiness.description,
      address: `${selectedBusiness.name}, ${selectedCity}`,
    });
    setSaved(newState);
    setActiveAction('save');
  };

  const handleToggleBusinessRoute = () => {
    const newState = toggleSavedRoute({
      id: currentBusinessId,
      title: selectedBusiness.name,
      category: selectedBusiness.type,
      city: selectedCity,
      description: selectedBusiness.description,
      address: `${selectedBusiness.name}, ${selectedCity}`,
    });
    setRouteSaved(newState);
    setActiveAction('route');
  };
  const businessPickerRef = useRef<HTMLDivElement>(null);
  const nearbyBusinesses = BUSINESS_EXAMPLES[selectedCity] || BUSINESS_EXAMPLES["Bogotá"];

  useEffect(() => {
    setSelectedBusiness(nearbyBusinesses[0]);
    setIsBusinessListOpen(false);
  }, [selectedCity]);

  useEffect(() => {
    if (!isBusinessListOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!businessPickerRef.current?.contains(event.target as Node)) setIsBusinessListOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsBusinessListOpen(false);
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isBusinessListOpen]);

  const route = routeState.route;
  const uberLocation = (point: { latitude: number; longitude: number; name: string; address: string }) => JSON.stringify({
    latitude: point.latitude,
    longitude: point.longitude,
    addressLine1: point.name,
    addressLine2: point.address
  });
  const uberRouteUrl = route
    ? `https://m.uber.com/looking?pickup=${encodeURIComponent(uberLocation(route.origin))}&drop%5B0%5D=${encodeURIComponent(uberLocation(route.destination))}`
    : 'https://m.uber.com/looking?pickup=my_location';
  const googleRouteUrl = (mode: 'driving' | 'transit') => route
    ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(route.origin.address)}&destination=${encodeURIComponent(route.destination.address)}&travelmode=${mode}`
    : 'https://www.google.com/maps';

  return (
    <>
      {/* Se sustituye -mt-10 por mt-12 para que baje y respete el espacio de las tarjetas de la Sesión 2 */}
      <div className="w-full max-w-[1550px] mx-auto mt-6 md:mt-10 z-40 relative px-3 sm:px-4 lg:px-6 flex flex-col lg:flex-row gap-4 lg:gap-6 items-stretch lg:items-center">
        
        {/* Cápsula 1: Búsqueda rápida */}
        <div className="w-full lg:w-1/2 bg-[#ebf2ff] rounded-[2rem] sm:rounded-[3rem] px-5 sm:px-7 py-3.5 sm:py-4 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 border border-white/90">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 bg-blue-100 text-blue-600 rounded-full shrink-0 shadow-sm">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-[11px] sm:text-xs font-black text-blue-900 uppercase tracking-wide">{t('¿Buscas algo rápido?')}</h3>
              <p className="text-[9px] text-blue-500 font-bold uppercase tracking-tight whitespace-nowrap mt-0.5">{t('Encuentra lugares recomendados cerca')}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <div className="flex bg-white rounded-full p-1 shadow-inner gap-1 shrink-0">
              {['1 KM', '2 KM', '3 KM'].map(km => (
                <button 
                  key={km} 
                  onClick={() => setRadius(km)} 
                  className={`px-2.5 sm:px-3 py-1.5 rounded-full text-[9px] font-black transition-all duration-300 cursor-pointer
                    ${radius === km 
                      ? 'bg-blue-600 text-white shadow-[0_0_12px_rgba(37,99,235,0.7)]' 
                      : 'text-gray-400 hover:text-blue-600 hover:bg-blue-50'}`}
                >
                  {km}
                </button>
              ))}
            </div>

            <button 
              onClick={() => setIsMapModalOpen(true)}
              className="bg-blue-600 text-white px-3.5 sm:px-4 py-2.5 rounded-full text-[9px] font-black uppercase flex items-center gap-1.5 hover:bg-blue-700 shadow-md shrink-0 transition-transform active:scale-95 whitespace-nowrap cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5"/> {t('Abrir Mapa')}
            </button>
          </div>
        </div>

        {/* Cápsula 2: Destino */}
        <div className="w-full lg:w-1/2 bg-[#ebf2ff] rounded-[2rem] sm:rounded-[3rem] px-5 sm:px-8 py-3.5 sm:py-4 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 border border-white/90 relative">
          <div>
            <h3 className="text-[11px] sm:text-xs font-black text-blue-900 uppercase tracking-wide">{t('Fuga aventurera')}</h3>
            <p className="text-[9px] text-blue-500 font-bold uppercase tracking-tight whitespace-nowrap mt-0.5">{t('Tu próxima escapada cerca de la ciudad')}</p>
          </div>
          
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="bg-white hover:bg-slate-50 border border-blue-100 text-slate-800 px-4 sm:px-5 py-2.5 rounded-full font-black text-[10px] flex items-center gap-3 shadow-sm transition-all w-full sm:w-auto min-w-[160px] justify-between shrink-0 cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-blue-500"/> 
              <span className="uppercase">{selectedCity}</span>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}/>
          </button>

          {isOpen && (
            <div className="absolute top-full mt-2 left-0 sm:left-auto right-0 w-full sm:w-52 max-h-80 overflow-y-auto overscroll-contain bg-white rounded-3xl shadow-2xl p-2 z-[9999] border border-blue-50 animate-in fade-in zoom-in duration-200">
              {CIUDADES_COLOMBIA.map(({ id, nombre }) => (
                <button 
                  key={id} 
                  onClick={() => { onCityChange(nombre); setIsOpen(false); }} 
                  className={`block w-full text-left px-4 py-2 text-[10px] font-black uppercase rounded-2xl transition-all cursor-pointer
                    ${selectedCity === nombre ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-blue-50 hover:text-blue-600'}`}
                >
                  {nombre}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* VENTANA MODAL DEL MAPA */}
      {isMapModalOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-4 animate-in fade-in duration-200">
          <div className="bg-[#f6f7fb] w-full max-w-5xl rounded-[2rem] shadow-[0_25px_80px_rgba(15,23,42,0.35)] overflow-hidden border border-slate-200 flex flex-col max-h-[92vh] h-[86vh]">
            <div className="px-5 sm:px-6 py-4 sm:py-5 bg-gradient-to-r from-[#0f172a] via-[#1f2937] to-[#111827] text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase tracking-tight text-[#f3c623]">{selectedCity}</h3>
                </div>
                <button
                  onClick={() => setIsMapModalOpen(false)}
                  className="bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full transition-colors border border-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 p-3 sm:p-4 md:p-5 overflow-y-auto">
              <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-4 min-h-full">
                <div className="rounded-[1.5rem] overflow-hidden bg-slate-100 relative border border-slate-200 shadow-inner">
                  <RouteMapPreview
                    businessName={selectedBusiness.name}
                    city={selectedCity}
                    coordinates={selectedBusiness.coordinates}
                    onRouteChange={setRouteState}
                  />

                  <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-xl p-2.5 sm:p-3 z-20">
                    <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3">
                      <div ref={businessPickerRef} className="relative min-w-0">
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#0057a4]">Ruta desde KFC Quirigua</p>
                        <button
                          type="button"
                          aria-label="Elegir negocio de destino"
                          aria-haspopup="listbox"
                          aria-expanded={isBusinessListOpen}
                          onClick={() => setIsBusinessListOpen(!isBusinessListOpen)}
                          className="mt-1 flex max-w-[220px] items-center gap-2 rounded-lg text-left text-sm font-black uppercase text-slate-800 outline-none transition-colors hover:text-[#0057a4] focus-visible:ring-2 focus-visible:ring-[#f3c623]"
                        >
                          <span className="truncate">{selectedBusiness.name}</span>
                          <ChevronDown className={`h-4 w-4 shrink-0 text-[#0057a4] transition-transform duration-200 ${isBusinessListOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {isBusinessListOpen && (
                          <div
                            role="listbox"
                            aria-label="Destinos disponibles"
                            className="absolute bottom-full left-0 z-40 mb-2 w-[min(19rem,calc(100vw-5rem))] overflow-hidden rounded-2xl border border-white/15 bg-slate-950/95 p-2 text-white shadow-[0_20px_45px_rgba(15,23,42,0.4)] backdrop-blur-xl animate-in fade-in slide-in-from-bottom-2 duration-200"
                          >
                            <div className="flex items-center justify-between px-2 pb-2 pt-1">
                              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400">Elige tu destino</span>
                              <span className="rounded-full bg-[#f3c623]/15 px-2 py-1 text-[8px] font-black uppercase text-[#f3c623]">{nearbyBusinesses.length} lugares</span>
                            </div>
                            {nearbyBusinesses.map((place) => {
                              const isSelected = selectedBusiness.name === place.name;
                              const CategoryIcon = place.type === 'Hotel' ? Building2 : Utensils;
                              return (
                                <button
                                  key={place.name}
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  onClick={() => {
                                    setSelectedBusiness(place);
                                    setIsBusinessListOpen(false);
                                  }}
                                  className={`group flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-all duration-200 ${isSelected ? 'bg-white/10' : 'hover:bg-white/[0.07]'}`}
                                >
                                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-colors ${isSelected ? 'bg-[#f3c623] text-slate-950' : 'bg-white/10 text-slate-300 group-hover:bg-[#0057a4] group-hover:text-white'}`}>
                                    <CategoryIcon className="h-4 w-4" />
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className={`block truncate text-[9px] font-black uppercase ${isSelected ? 'text-white' : 'text-slate-200'}`}>{place.name}</span>
                                    <span className="mt-1 block text-[8px] font-bold uppercase tracking-wide text-slate-400">{place.type} · {selectedCity}</span>
                                  </span>
                                  {isSelected && <Check className="h-4 w-4 shrink-0 text-[#f3c623]" />}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                      <span className={`text-[9px] font-black uppercase px-2 py-1 rounded-full ${routeState.status === 'ready' ? 'bg-[#f3c623]/20 text-[#0057a4]' : 'bg-slate-100 text-slate-600'}`}>
                        {routeState.status === 'ready' ? `${route?.distanceKm.toFixed(1)} km` : routeState.status === 'loading' ? 'Calculando' : 'Sin ruta'}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2 overflow-hidden">
                      <div className="flex-1 rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                        <p className="text-[10px] font-black uppercase text-slate-800 truncate">{selectedBusiness.name}</p>
                        <p className="text-[8px] font-bold uppercase text-[#0057a4] mt-1">{selectedBusiness.type}</p>
                      </div>
                      <div className="w-24 shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-2 text-center">
                        <p className="text-[8px] font-black uppercase tracking-wide text-slate-500">Distancia</p>
                        <p className="text-[10px] font-black text-slate-800 mt-1">{route ? `${route.distanceKm.toFixed(1)} km` : '--'}</p>
                        <div className="border-t border-slate-200 my-1.5" />
                        <p className="text-[7px] font-black uppercase tracking-wide text-slate-500">En carro</p>
                        <p className="text-[10px] font-black text-slate-800 mt-1">
                          {route ? route.durationMinutes < 60 ? `${Math.round(route.durationMinutes)} min` : `${Math.floor(route.durationMinutes / 60)} h ${Math.round(route.durationMinutes % 60)} min` : '--'}
                        </p>
                      </div>
                    </div>
                    {routeState.status === 'error' && <p className="mt-2 text-[9px] font-semibold text-red-600">{routeState.message}</p>}
                  </div>
                </div>

                <div className="rounded-[1.5rem] bg-white border border-slate-200 shadow-sm p-4 flex flex-col gap-3">
                  <div className="rounded-2xl bg-slate-100 p-3 border border-slate-200">
                    <p className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-500">Negocio</p>
                    <h4 className="mt-2 text-xl font-black uppercase text-slate-900">{selectedBusiness.name}</h4>
                    <p className="mt-1 text-[10px] font-bold uppercase text-blue-600">{selectedBusiness.type}</p>
                    <p className="mt-3 text-[11px] text-slate-600 leading-relaxed">{selectedBusiness.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={handleToggleBusinessSave}
                      className="flex items-center justify-center gap-2 rounded-2xl border border-[#0057a4] bg-[#0057a4] text-white px-3 py-3 text-[10px] font-black uppercase tracking-wide hover:bg-[#004b8d] hover:shadow-[0_10px_20px_rgba(0,87,164,0.35)] transition-all duration-200 cursor-pointer transform hover:-translate-y-0.5"
                    >
                      <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current text-[#f3c623]' : ''}`} />
                      {saved ? 'Guardado' : 'Guardar'}
                    </button>

                    <button
                      onClick={handleToggleBusinessRoute}
                      className="flex items-center justify-center gap-2 rounded-2xl border border-[#f3c623] bg-[#f3c623] text-slate-900 px-3 py-3 text-[10px] font-black uppercase tracking-wide hover:bg-[#e4b914] hover:shadow-[0_10px_20px_rgba(243,198,35,0.35)] transition-all duration-200 cursor-pointer transform hover:-translate-y-0.5"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      {routeSaved ? 'En ruta' : 'Mi ruta'}
                    </button>

                    <button
                      onClick={() => setActiveAction(activeAction === 'social' ? null : 'social')}
                      className="col-span-2 flex items-center justify-center gap-2 rounded-2xl border border-[#c1121f] bg-[#c1121f] text-white px-3 py-3 text-[10px] font-black uppercase tracking-wide hover:bg-[#a10f1b] hover:shadow-[0_12px_24px_rgba(193,18,31,0.3)] transition-all duration-200 cursor-pointer transform hover:-translate-y-0.5"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      Ver más
                    </button>

                    <button
                      onClick={() => setActiveAction(activeAction === 'transport' ? null : 'transport')}
                      className="col-span-2 flex items-center justify-center gap-2 rounded-2xl border border-[#0057a4] bg-[#0057a4] text-white px-3 py-3 text-[10px] font-black uppercase tracking-wide hover:bg-[#004b8d] hover:shadow-[0_12px_24px_rgba(0,87,164,0.28)] transition-all duration-200 cursor-pointer transform hover:-translate-y-0.5"
                    >
                      <CarFront className="w-3.5 h-3.5" />
                      Transporte
                    </button>
                  </div>

                  {activeAction === 'social' && (
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                      <p className="text-[9px] font-black uppercase tracking-[0.22em] text-slate-500">Redes sociales</p>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="group flex items-center justify-center rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white py-2 text-blue-700 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(37,99,235,0.16)] transition-all duration-200">
                          <SiFacebook className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="group flex items-center justify-center rounded-xl border border-pink-200 bg-gradient-to-br from-pink-50 to-white py-2 text-pink-700 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(236,72,153,0.16)] transition-all duration-200">
                          <SiInstagram className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                        <a href="https://example.com" target="_blank" rel="noreferrer" className="group flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white py-2 text-[9px] font-black uppercase text-emerald-700 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(16,185,129,0.16)] transition-all duration-200">
                          <Globe className="w-3.5 h-3.5" />
                          Web
                        </a>
                      </div>
                    </div>
                  )}

                  {activeAction === 'transport' && (
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                      <p className="text-[9px] font-black uppercase tracking-[0.22em] text-slate-500">Transporte</p>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        <a href={uberRouteUrl} target="_blank" rel="noreferrer" className="group flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white py-2 text-[9px] font-black uppercase text-slate-700 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_12px_18px_rgba(15,23,42,0.12)] transition-all duration-200">
                          <CarFront className="w-3.5 h-3.5 text-slate-800 group-hover:scale-110 transition-transform" />
                          Uber
                        </a>
                        <a href="https://web.didiglobal.com/co/pasajero/" target="_blank" rel="noreferrer" className="group flex items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-gradient-to-br from-red-50 to-white py-2 text-[9px] font-black uppercase text-red-700 hover:-translate-y-1 hover:border-red-300 hover:shadow-[0_12px_18px_rgba(220,38,38,0.12)] transition-all duration-200">
                          <CarFront className="w-3.5 h-3.5 text-red-600 group-hover:scale-110 transition-transform" />
                          Didi
                        </a>
                        <a href={googleRouteUrl('driving')} target="_blank" rel="noreferrer" className="group flex items-center justify-center gap-1.5 rounded-xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white py-2 text-[9px] font-black uppercase text-amber-700 hover:-translate-y-1 hover:border-amber-300 hover:shadow-[0_12px_18px_rgba(245,158,11,0.12)] transition-all duration-200">
                          <CarFront className="w-3.5 h-3.5 text-amber-600 group-hover:scale-110 transition-transform" />
                          Taxi
                        </a>
                        <a href={googleRouteUrl('transit')} target="_blank" rel="noreferrer" className="group flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white py-2 text-[9px] font-black uppercase text-emerald-700 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_12px_18px_rgba(16,185,129,0.12)] transition-all duration-200">
                          <BusFront className="w-3.5 h-3.5 text-emerald-600 group-hover:scale-110 transition-transform" />
                          Transmilenio
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}