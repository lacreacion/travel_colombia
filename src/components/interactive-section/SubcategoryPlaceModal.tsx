'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Navigation,
  ExternalLink,
  CarFront,
  MapPin,
  Plane,
  Bus,
  ArrowRight
} from 'lucide-react';
import { SubcategoryPlace } from '@/data/interactivePlacesData';
import {
  isPlaceSaved,
  isPlaceInRoute,
  toggleSavedPlace,
  toggleSavedRoute,
} from '@/lib/savedPlaces';

interface SubcategoryPlaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  subcategoria: string;
  ciudad: string;
  places: SubcategoryPlace[];
}

export default function SubcategoryPlaceModal({
  isOpen,
  onClose,
  subcategoria,
  ciudad,
  places,
}: SubcategoryPlaceModalProps) {
  const [selectedPlace, setSelectedPlace] = useState<SubcategoryPlace | null>(null);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [isInRoute, setIsInRoute] = useState(false);
  const [showTransportMenu, setShowTransportMenu] = useState(false);

  // Sincronizar estado específico de este lugar
  useEffect(() => {
    if (selectedPlace) {
      setIsSaved(isPlaceSaved(selectedPlace.id));
      setIsInRoute(isPlaceInRoute(selectedPlace.id));
    } else {
      setIsSaved(false);
      setIsInRoute(false);
    }
  }, [selectedPlace]);

  // Escuchar eventos globales de cambios en guardados / rutas
  useEffect(() => {
    const handleSavedChange = () => {
      if (selectedPlace) {
        setIsSaved(isPlaceSaved(selectedPlace.id));
      }
    };
    const handleRoutesChange = () => {
      if (selectedPlace) {
        setIsInRoute(isPlaceInRoute(selectedPlace.id));
      }
    };
    window.addEventListener('saved-places-changed', handleSavedChange);
    window.addEventListener('saved-routes-changed', handleRoutesChange);
    return () => {
      window.removeEventListener('saved-places-changed', handleSavedChange);
      window.removeEventListener('saved-routes-changed', handleRoutesChange);
    };
  }, [selectedPlace]);

  const handleToggleSave = () => {
    if (!selectedPlace) return;
    const newState = toggleSavedPlace({
      id: selectedPlace.id,
      title: selectedPlace.nombre,
      category: subcategoria,
      city: ciudad,
      image: selectedPlace.imagenes[0],
      description: selectedPlace.descripcionCorta,
      address: `${selectedPlace.nombre}, ${ciudad}`,
    });
    setIsSaved(newState);
  };

  const handleToggleRoute = () => {
    if (!selectedPlace) return;
    const newState = toggleSavedRoute({
      id: selectedPlace.id,
      title: selectedPlace.nombre,
      category: subcategoria,
      city: ciudad,
      image: selectedPlace.imagenes[0],
      description: selectedPlace.descripcionCorta,
      address: `${selectedPlace.nombre}, ${ciudad}`,
    });
    setIsInRoute(newState);
  };

  // Reset al abrir o cambiar de lugar
  useEffect(() => {
    setSelectedPlace(null);
    setCurrentImgIndex(0);
    setShowTransportMenu(false);
  }, [subcategoria, ciudad, isOpen]);

  // Cerrar con Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedPlace) {
          setSelectedPlace(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedPlace, onClose]);

  if (!isOpen) return null;

  const handleNextImage = () => {
    if (!selectedPlace) return;
    setCurrentImgIndex((prev) => (prev + 1) % selectedPlace.imagenes.length);
  };

  const handlePrevImage = () => {
    if (!selectedPlace) return;
    setCurrentImgIndex((prev) => (prev - 1 + selectedPlace.imagenes.length) % selectedPlace.imagenes.length);
  };

  const queryMaps = selectedPlace
    ? encodeURIComponent(`${selectedPlace.nombre}, ${ciudad}, Colombia`)
    : encodeURIComponent(`${subcategoria}, ${ciudad}, Colombia`);

  const urlIr = `https://www.google.com/maps/search/?api=1&query=${queryMaps}`;
  const urlRuta = `https://www.google.com/maps/dir/?api=1&destination=${queryMaps}`;

  const transportOptions = [
    { name: 'Uber', icon: CarFront, link: `https://m.uber.com/ul/?action=setPickup&dropoff[formatted_address]=${queryMaps}` },
    { name: 'DiDi', icon: CarFront, link: `https://didi-food.com` },
    { name: 'TransMilenio / Masivo', icon: Bus, link: `https://www.google.com/maps/dir/?api=1&travelmode=transit&destination=${queryMaps}` },
    { name: 'Bus Municipal', icon: Bus, link: `https://www.google.com/maps/search/?api=1&query=paradero+bus+${encodeURIComponent(ciudad)}` },
    { name: 'Terminal de transporte', icon: Bus, link: `https://www.google.com/maps/search/?api=1&query=Terminal+de+Transporte+${encodeURIComponent(ciudad)}` },
    { name: 'Aeropuerto', icon: Plane, link: `https://www.google.com/maps/search/?api=1&query=Aeropuerto+${encodeURIComponent(ciudad)}` },
  ];

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[92vh] sm:max-h-[88vh] border border-slate-200 animate-in zoom-in-95 duration-200 relative">
        
        {/* Cabecera (Header): Degradado rojo elegante con el mismo estilo */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-5 bg-gradient-to-r from-red-700 via-rose-500 to-red-800 text-white flex items-center justify-between shrink-0 shadow-md relative">
          <div>
            <p className="text-[10px] md:text-xs font-black tracking-[0.25em] uppercase text-rose-200 drop-shadow">
              {ciudad}
            </p>
            <h2 className="text-lg sm:text-xl md:text-2xl font-black uppercase tracking-tight drop-shadow-md text-white mt-0.5">
              {subcategoria}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-all duration-200 hover:rotate-90 cursor-pointer shadow-sm"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cuerpo del Modal */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-50">
          {!selectedPlace ? (
            /* Vista 1: Grilla de lugares */
            <div>
              <div className="mb-4">
                <p className="text-xs uppercase font-bold text-slate-500 tracking-wider">
                  Lugares destacados en <span className="text-red-600 font-extrabold">{ciudad}</span> ({places.length} disponibles)
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {places.map((place) => (
                  <div
                    key={place.id}
                    onClick={() => {
                      setSelectedPlace(place);
                      setCurrentImgIndex(0);
                      setShowTransportMenu(false);
                    }}
                    className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-red-500 transition-all duration-300 cursor-pointer flex flex-col hover:-translate-y-1"
                  >
                    {/* Imagen panorámica con bordes redondeados arriba */}
                    <div className="relative h-48 md:h-52 w-full overflow-hidden bg-slate-200">
                      <img
                        src={place.imagenes[0]}
                        alt={place.nombre}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-3 right-3 flex items-center gap-1.5">
                        {isPlaceSaved(place.id) && (
                          <span className="bg-[#0f172a]/85 text-[#ffee00] p-1.5 rounded-full backdrop-blur-md shadow-sm" title="Lugar guardado">
                            <Bookmark className="w-3.5 h-3.5 fill-[#ffee00]" />
                          </span>
                        )}
                        {isPlaceInRoute(place.id) && (
                          <span className="bg-amber-500 text-slate-950 p-1.5 rounded-full backdrop-blur-md shadow-sm" title="En tu ruta">
                            <Navigation className="w-3.5 h-3.5 fill-slate-950" />
                          </span>
                        )}
                        <span className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider">
                          {place.subcategoria}
                        </span>
                      </div>
                    </div>

                    {/* Contenido de la tarjeta */}
                    <div className="p-4 flex flex-col flex-1 justify-between">
                      <div>
                        <h3 className="text-base font-black text-slate-900 uppercase tracking-tight group-hover:text-red-600 transition-colors line-clamp-1">
                          {place.nombre}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed">
                          {place.descripcionCorta}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-red-600 text-xs font-bold uppercase tracking-wider">
                        <span>Ver información y fotos</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Vista 2: Detalle del lugar */
            <div className="animate-in fade-in duration-200">
              {/* Botón Volver */}
              <div className="mb-4 flex items-center justify-between">
                <button
                  onClick={() => setSelectedPlace(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-red-600 hover:text-red-800 transition-colors cursor-pointer py-1 px-2.5 rounded-lg hover:bg-red-50"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>VOLVER</span>
                </button>
                <span className="text-[11px] font-bold text-slate-400 uppercase">
                  Foto {currentImgIndex + 1} de {selectedPlace.imagenes.length}
                </span>
              </div>

              {/* Carrusel de imágenes grande */}
              <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden shadow-lg bg-black group">
                <img
                  src={selectedPlace.imagenes[currentImgIndex]}
                  alt={`${selectedPlace.nombre} - ${currentImgIndex + 1}`}
                  className="w-full h-full object-cover transition-all duration-500"
                />

                {/* Flechas circulares flotantes */}
                <button
                  onClick={handlePrevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-sm hover:scale-110"
                  aria-label="Foto anterior"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-sm hover:scale-110"
                  aria-label="Siguiente foto"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Indicadores de foto abajo */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full">
                  {selectedPlace.imagenes.map((_, i) => (
                    <span
                      key={i}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === currentImgIndex ? 'w-6 bg-white' : 'w-2 bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Información del lugar */}
              <div className="mt-5 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
                <p className="text-xs font-black text-red-600 uppercase tracking-widest">
                  {selectedPlace.subcategoria} · {selectedPlace.ciudad}
                </p>
                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mt-1">
                  {selectedPlace.nombre}
                </h3>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed font-normal">
                  {selectedPlace.descripcionDetallada}
                </p>

                {/* Recomendaciones y horario */}
                <div className="mt-4 p-3.5 bg-red-50/80 rounded-xl border border-red-100/90 text-xs text-slate-700 leading-relaxed font-medium">
                  <span className="font-bold text-red-900">Recomendaciones: </span>
                  {selectedPlace.recomendaciones}
                </div>
              </div>

              {/* Fila inferior de 5 botones de acción */}
              <div className="mt-6 relative">
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-2.5">
                  
                  {/* 1. GUARDAR (#0f172a, texto blanco, icono bookmark) */}
                  <button
                    onClick={handleToggleSave}
                    className="flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl bg-[#0f172a] hover:bg-slate-800 text-white text-[11px] sm:text-xs font-black uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    <Bookmark className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isSaved ? 'fill-yellow-400 text-yellow-400' : 'text-white'}`} />
                    <span>{isSaved ? 'GUARDADO' : 'GUARDAR'}</span>
                  </button>

                  {/* 2. MI RUTA (#eab308, texto negro, icono avión de papel/navegación) */}
                  <button
                    onClick={handleToggleRoute}
                    className="flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl bg-[#eab308] hover:bg-yellow-400 text-slate-950 text-[11px] sm:text-xs font-black uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    <Navigation className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isInRoute ? 'fill-slate-950 text-slate-950' : 'text-slate-950'}`} />
                    <span>{isInRoute ? 'EN RUTA' : 'MI RUTA'}</span>
                  </button>

                  {/* 3. IR (#059669, texto blanco, icono enlace externo) */}
                  <a
                    href={urlIr}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-[11px] sm:text-xs font-black uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span>IR</span>
                  </a>

                  {/* 4. TRANSPORTE (#0369a1, texto blanco, icono carro) */}
                  <div className="relative">
                    <button
                      onClick={() => setShowTransportMenu(!showTransportMenu)}
                      className="w-full h-full flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl bg-[#0369a1] hover:bg-sky-800 text-white text-[11px] sm:text-xs font-black uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer"
                    >
                      <CarFront className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      <span>TRANSPORTE</span>
                    </button>

                    {/* Menú desplegable de transporte */}
                    {showTransportMenu && (
                      <div className="absolute bottom-full mb-2 left-0 sm:left-auto sm:right-0 w-[min(16rem,calc(100vw-2.5rem))] bg-white rounded-2xl shadow-2xl border border-slate-200 p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                        <div className="p-2 border-b border-slate-100 flex items-center justify-between">
                          <span className="text-[11px] font-black uppercase tracking-wider text-slate-700">Opciones hacia el lugar</span>
                          <button onClick={() => setShowTransportMenu(false)} className="text-slate-400 hover:text-slate-600">
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="py-1 flex flex-col gap-1">
                          {transportOptions.map((opt) => (
                            <a
                              key={opt.name}
                              href={opt.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-red-50 hover:text-red-800 transition-colors"
                            >
                              <opt.icon className="w-4 h-4 text-red-600" />
                              <span>{opt.name}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 5. RUTA (#b91c1c, texto blanco, icono pin de ubicación) */}
                  <a
                    href={urlRuta}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl bg-[#b91c1c] hover:bg-red-800 text-white text-[11px] sm:text-xs font-black uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer col-span-2 sm:col-span-1"
                  >
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span>RUTA</span>
                  </a>

                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
