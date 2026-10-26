'use client';

import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Bookmark,
  ExternalLink,
  MapPin,
  MessageSquare,
  CarFront,
  Star,
  X,
  Bus,
  Plane,
  Check
} from 'lucide-react';
import { FilterBusinessItem } from '@/data/interactivePlacesData';
import CommentsModal from './CommentsModal';
import { isPlaceSaved, toggleSavedPlace } from '@/lib/savedPlaces';

interface FilterResultCardProps {
  item: FilterBusinessItem;
}

export default function FilterResultCard({ item }: FilterResultCardProps) {
  const [currentImgIdx, setCurrentImgIdx] = useState(0);
  const [isSaved, setIsSaved] = useState(() => isPlaceSaved(item.id));
  const [showTransportMenu, setShowTransportMenu] = useState(false);
  const [showCommentsModal, setShowCommentsModal] = useState(false);

  useEffect(() => {
    setIsSaved(isPlaceSaved(item.id));
  }, [item.id]);

  useEffect(() => {
    const handleSavedChange = () => {
      setIsSaved(isPlaceSaved(item.id));
    };
    window.addEventListener('saved-places-changed', handleSavedChange);
    return () => window.removeEventListener('saved-places-changed', handleSavedChange);
  }, [item.id]);

  const handleNextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIdx((prev) => (prev + 1) % item.images.length);
  };

  const handlePrevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIdx((prev) => (prev - 1 + item.images.length) % item.images.length);
  };

  const handleToggleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newState = toggleSavedPlace({
      id: item.id,
      title: item.name,
      category: item.hotelType || item.placeType || item.coolType || (item.category === 'restaurantes' ? 'Restaurante' : 'Lugar'),
      city: item.city,
      image: item.images[0],
      description: item.address,
      link: item.link,
    });
    setIsSaved(newState);
  };

  const queryMaps = encodeURIComponent(`${item.name}, ${item.city}, Colombia`);
  const urlMap = `https://www.google.com/maps/search/?api=1&query=${queryMaps}`;

  const transportOptions = [
    { name: 'Uber', icon: CarFront, link: `https://m.uber.com/ul/?action=setPickup&dropoff[formatted_address]=${queryMaps}` },
    { name: 'DiDi', icon: CarFront, link: 'https://didi-food.com' },
    { name: 'TransMilenio / Masivo', icon: Bus, link: `https://www.google.com/maps/dir/?api=1&travelmode=transit&destination=${queryMaps}` },
    { name: 'Bus Municipal', icon: Bus, link: `https://www.google.com/maps/search/?api=1&query=paradero+bus+${encodeURIComponent(item.city)}` },
    { name: 'Terminal de transporte', icon: Bus, link: `https://www.google.com/maps/search/?api=1&query=Terminal+de+Transporte+${encodeURIComponent(item.city)}` },
    { name: 'Aeropuerto', icon: Plane, link: `https://www.google.com/maps/search/?api=1&query=Aeropuerto+${encodeURIComponent(item.city)}` },
  ];

  const handleCardClick = () => {
    if (item.link) {
      window.open(item.link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <>
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group">
        
        {/* Parte Superior: Carrusel de 3 imágenes */}
        <div className="relative h-56 md:h-64 w-full bg-slate-900 overflow-hidden select-none">
          <img
            src={item.images[currentImgIdx] || item.images[0]}
            alt={`${item.name} - ${currentImgIdx + 1}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {/* Degradado para contraste */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

          {/* Flechas circulares del carrusel */}
          {item.images.length > 1 && (
            <>
              <button
                onClick={handlePrevImg}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-sm"
                aria-label="Foto anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextImg}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-sm"
                aria-label="Siguiente foto"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Píldora de Categoría o Tipo arriba a la izquierda */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <span className="bg-red-600/90 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full backdrop-blur-md shadow-sm">
              {item.hotelType || item.placeType || item.coolType || (item.category === 'restaurantes' ? 'Restaurante' : 'Lugar')}
            </span>
            {item.countrySpecialty && (
              <span className="bg-amber-500/90 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full backdrop-blur-md shadow-sm">
                {item.countrySpecialty}
              </span>
            )}
          </div>

          {/* Rating arriba a la derecha */}
          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 text-white text-xs font-black">
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            <span>{item.rating.toFixed(1)}</span>
            <span className="text-[10px] text-white/70">({item.reviewsCount})</span>
          </div>

          {/* Indicadores de 3 puntos del carrusel abajo */}
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
            {item.images.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === currentImgIdx ? 'w-5 bg-yellow-400' : 'w-1.5 bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Parte Central: Información */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-red-600 font-bold uppercase tracking-wide">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{item.address || item.city}</span>
            </div>

            <h3
              onClick={handleCardClick}
              className="text-lg font-black text-slate-900 uppercase tracking-tight mt-1 line-clamp-1 hover:text-red-600 transition-colors cursor-pointer"
              title={item.name}
            >
              {item.name}
            </h3>

            {/* Badges y detalles según tipo */}
            <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-bold text-slate-600">
              {item.price && (
                <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded-md">
                  ${item.price.toLocaleString('es-CO')} / noche
                </span>
              )}
              {item.guests && (
                <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                  Para {item.guests} pers.
                </span>
              )}
              {item.spaPool && (
                <span className="bg-sky-50 text-sky-800 border border-sky-200 px-2 py-0.5 rounded-md">
                  Spa / Piscina
                </span>
              )}
              {item.pets && (
                <span className="bg-purple-50 text-purple-800 border border-purple-200 px-2 py-0.5 rounded-md">
                  Pet Friendly
                </span>
              )}
              {item.liveMusic && (
                <span className="bg-rose-50 text-rose-800 border border-rose-200 px-2 py-0.5 rounded-md">
                  Música en Vivo
                </span>
              )}
              {item.themed && (
                <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-md">
                  Temática: {item.themed}
                </span>
              )}
              {item.fastFood && (
                <span className="bg-orange-50 text-orange-800 border border-orange-200 px-2 py-0.5 rounded-md">
                  {item.fastFood}
                </span>
              )}
              {item.free !== undefined && (
                <span className={`px-2 py-0.5 rounded-md ${item.free ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-slate-100 text-slate-700'}`}>
                  {item.free ? 'Entrada Gratis' : 'Con cobro'}
                </span>
              )}
              {item.openNow !== undefined && (
                <span className={`px-2 py-0.5 rounded-md ${item.openNow ? 'bg-emerald-100 text-emerald-900 font-extrabold' : 'bg-slate-200 text-slate-600'}`}>
                  {item.openNow ? 'Abierto ahora' : 'Cerrado ahora'}
                </span>
              )}
            </div>
          </div>

          {/* Botones de Interacción obligatorios */}
          <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
            
            {/* Fila principal: Me interesa + Guardar */}
            <div className="grid grid-cols-2 gap-2">
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase tracking-wider shadow-sm transition-all text-center cursor-pointer active:scale-95"
              >
                <span>Me interesa</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={handleToggleSave}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-xs font-black uppercase tracking-wider transition-all cursor-pointer active:scale-95 ${
                  isSaved
                    ? 'bg-yellow-400 text-slate-950 border-yellow-500 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-slate-950' : ''}`} />
                <span>{isSaved ? 'Guardado' : 'Guardar'}</span>
              </button>
            </div>

            {/* Fila secundaria: Mapa + Comentarios + Transporte */}
            <div className="grid grid-cols-3 gap-1 sm:gap-1.5 relative">
              
              {/* Mapa */}
              <a
                href={urlMap}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 py-2 px-1.5 sm:px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] sm:text-[11px] font-bold uppercase transition-colors text-center"
                title="Ver ubicación en el mapa"
              >
                <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0" />
                <span>Mapa</span>
              </a>

              {/* Comentarios o experiencias */}
              <button
                onClick={() => setShowCommentsModal(true)}
                className="flex items-center justify-center gap-1 py-2 px-1.5 sm:px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] sm:text-[11px] font-bold uppercase transition-colors cursor-pointer"
                title="Ver o dejar comentarios"
              >
                <MessageSquare className="w-3.5 h-3.5 text-red-600 shrink-0" />
                <span>Opinión</span>
              </button>

              {/* Transporte con Menú desplegable */}
              <div className="relative">
                <button
                  onClick={() => setShowTransportMenu(!showTransportMenu)}
                  className="w-full h-full flex items-center justify-center gap-1 py-2 px-1.5 sm:px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] sm:text-[11px] font-bold uppercase transition-colors cursor-pointer"
                  title="Opciones de transporte hacia este lugar"
                >
                  <CarFront className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                  <span>Rutas</span>
                </button>

                {showTransportMenu && (
                  <div className="absolute bottom-full mb-2 right-0 w-[min(16rem,calc(100vw-3rem))] bg-white rounded-2xl shadow-2xl border border-slate-200 p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="p-2 border-b border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase text-slate-700">Transporte hacia {item.name.split(' ')[0]}</span>
                      <button onClick={() => setShowTransportMenu(false)} className="text-slate-400 hover:text-slate-600">
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="py-1 flex flex-col gap-1">
                      {transportOptions.map((opt) => (
                        <a
                          key={opt.name}
                          href={opt.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-800 transition-colors"
                        >
                          <opt.icon className="w-3.5 h-3.5 text-sky-600" />
                          <span>{opt.name}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Modal de Comentarios y Experiencias */}
      <CommentsModal
        isOpen={showCommentsModal}
        onClose={() => setShowCommentsModal(false)}
        placeName={item.name}
        initialComments={item.comments}
      />
    </>
  );
}

