'use client';

import { useEffect, useState } from 'react';
import { Bookmark, MapPin, Navigation, X, CarFront, BusFront, ChevronLeft, ExternalLink } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import {
  CATEGORIAS_EXPLORADOR,
  type LugarExplorador,
  type SubcategoriaExplorador,
} from '@/data/explorador';

interface SavedPlaceItem {
  id: string;
  title: string;
  category: string;
  city: string;
  image?: string;
}

interface Props {
  selectedCity: string;
}

const SAVED_KEY = 'travel_colombia_saved';
const ROUTE_KEY = 'travel_colombia_route';

function readIds(key: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const parsed: SavedPlaceItem[] = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(parsed) ? parsed.map((item) => item.id) : [];
  } catch {
    return [];
  }
}

function toggleInList(key: string, item: SavedPlaceItem): string[] {
  const current: SavedPlaceItem[] = (() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  })();
  const index = current.findIndex((entry) => entry.id === item.id);
  if (index > -1) current.splice(index, 1);
  else current.push(item);
  localStorage.setItem(key, JSON.stringify(current));
  return current.map((entry) => entry.id);
}

export default function CarouselSession3({ selectedCity }: Props) {
  const { t } = useLanguage();
  const [categoriaActivaId, setCategoriaActivaId] = useState<string | null>(null);
  const [subcategoriaActiva, setSubcategoriaActiva] = useState<SubcategoriaExplorador | null>(null);
  const [lugarActivo, setLugarActivo] = useState<LugarExplorador | null>(null);
  const [imagenIndex, setImagenIndex] = useState(0);
  const [transporteAbierto, setTransporteAbierto] = useState(false);
  const [guardados, setGuardados] = useState<string[]>(() => readIds(SAVED_KEY));
  const [enRuta, setEnRuta] = useState<string[]>(() => readIds(ROUTE_KEY));
  const [ciudadAnterior, setCiudadAnterior] = useState(selectedCity);

  if (ciudadAnterior !== selectedCity) {
    setCiudadAnterior(selectedCity);
    setCategoriaActivaId(null);
    setSubcategoriaActiva(null);
    setLugarActivo(null);
    setTransporteAbierto(false);
  }

  useEffect(() => {
    if (!subcategoriaActiva) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLugarActivo(null);
        setSubcategoriaActiva(null);
        setTransporteAbierto(false);
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [subcategoriaActiva]);

  const categoriaActiva = categoriaActivaId
    ? CATEGORIAS_EXPLORADOR.find((c) => c.id === categoriaActivaId) ?? null
    : null;

  const handleCategoriaClick = (id: string) => {
    setCategoriaActivaId((prev) => (prev === id ? null : id));
    setSubcategoriaActiva(null);
    setLugarActivo(null);
    setTransporteAbierto(false);
  };

  const abrirSubcategoria = (sub: SubcategoriaExplorador) => {
    setSubcategoriaActiva(sub);
    setLugarActivo(null);
    setImagenIndex(0);
    setTransporteAbierto(false);
  };

  const cerrarModal = () => {
    setSubcategoriaActiva(null);
    setLugarActivo(null);
    setTransporteAbierto(false);
  };

  const lugarItemId = (lugar: LugarExplorador) => `${selectedCity}-${lugar.id}`;

  const buildItem = (lugar: LugarExplorador, categoria: string): SavedPlaceItem => ({
    id: lugarItemId(lugar),
    title: lugar.nombre,
    category: categoria,
    city: selectedCity,
    image: lugar.imagenes[0] || '',
  });

  const toggleGuardar = (lugar: LugarExplorador, categoria: string) => {
    setGuardados(toggleInList(SAVED_KEY, buildItem(lugar, categoria)));
  };

  const toggleRuta = (lugar: LugarExplorador, categoria: string) => {
    setEnRuta(toggleInList(ROUTE_KEY, buildItem(lugar, categoria)));
  };

  const queryMaps = lugarActivo
    ? encodeURIComponent(`${lugarActivo.nombre}, ${selectedCity}, Colombia`)
    : '';
  const irUrl = `https://www.google.com/maps/search/?api=1&query=${queryMaps}`;
  const rutaUrl = `https://www.google.com/maps/dir/?api=1&destination=${queryMaps}`;

  return (
    <section className="w-full max-w-[1350px] mx-auto px-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-slate-900">
          <span className="titulo-fuga italic">{t('Fuga aventurera')}</span>{' '}
          <span className="text-blue-700">{selectedCity}</span>
        </h2>
        <p className="text-xs md:text-sm text-slate-500 font-semibold mt-2 uppercase tracking-widest">
          {t('Elige una categoría para explorar')}
        </p>
      </div>

      {/* Nivel 1: categorías */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CATEGORIAS_EXPLORADOR.map((categoria) => (
          <button
            key={categoria.id}
            onClick={() => handleCategoriaClick(categoria.id)}
            className={`caja-luz-borde group h-56 rounded-3xl text-left shadow-[0_0_18px_rgba(59,130,246,0.45)] transition-all duration-300 cursor-pointer hover:scale-[1.04] hover:shadow-[0_0_50px_rgba(59,130,246,0.95)] ${
              categoriaActivaId === categoria.id ? 'scale-[1.02] shadow-[0_0_35px_rgba(37,99,235,0.8)]' : ''
            }`}
          >
            <span className="caja-luz-contenido">
              <img
                src={categoria.imagen}
                alt={t(categoria.nombre)}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute inset-0 block bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <span className="absolute bottom-0 left-0 right-0 block p-5 text-left">
                <span className="block text-white text-lg font-black uppercase tracking-wide">{t(categoria.nombre)}</span>
                <span className="block text-white/80 text-xs font-semibold mt-1">{categoria.descripcion}</span>
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* Nivel 2: subcategorías de la categoría elegida (aparecen solo al dar clic) */}
      {categoriaActiva && (
        <div className="mt-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-700">
              {t(categoriaActiva.nombre)}
            </h3>
            <button
              onClick={() => setCategoriaActivaId(null)}
              className="text-xs font-bold text-slate-400 hover:text-slate-700 transition-colors cursor-pointer flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full"
            >
              <X className="w-3.5 h-3.5" />
              <span>{t('Cerrar')}</span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {categoriaActiva.subcategorias.map((sub) => (
              <button
                key={sub.id}
                onClick={() => abrirSubcategoria(sub)}
                className="caja-luz-roja group h-36 rounded-2xl text-left shadow-md transition-shadow duration-300 cursor-pointer hover:shadow-[0_0_30px_rgba(239,68,68,0.8)]"
              >
                <span className="caja-luz-contenido caja-luz-contenido-sm">
                  <img
                    src={sub.imagen}
                    alt={sub.nombre}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute inset-0 block bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <span className="absolute bottom-0 left-0 right-0 block p-3 text-left">
                    <span className="block text-white text-xs md:text-sm font-black uppercase tracking-wide">{sub.nombre}</span>
                    <span className="block text-white/75 text-[10px] font-semibold mt-0.5 truncate">{sub.descripcion}</span>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Nivel 3: ventana con cajas de lugares */}
      {subcategoriaActiva && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-4xl rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh] sm:max-h-[86vh]">
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 text-white flex items-center justify-between gap-4 bg-[radial-gradient(circle_at_center,#38bdf8_0%,#2563eb_55%,#1e3a8a_100%)]">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.25em] text-white/85">{selectedCity}</p>
                <h3 className="text-base sm:text-lg md:text-xl font-black uppercase tracking-tight drop-shadow-[0_1px_2px_rgba(15,23,42,0.45)]">{subcategoriaActiva.nombre}</h3>
              </div>
              <button
                onClick={cerrarModal}
                className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors cursor-pointer"
                aria-label={t('Cerrar Mapa')}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 sm:p-5 overflow-y-auto">
              {!lugarActivo ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {subcategoriaActiva.lugares.map((lugar) => (
                    <button
                      key={lugar.id}
                      onClick={() => { setLugarActivo(lugar); setImagenIndex(0); setTransporteAbierto(false); }}
                      className="group text-left bg-slate-50 rounded-2xl border-2 border-slate-200 overflow-hidden transition-all cursor-pointer hover:border-blue-600 hover:shadow-[0_0_18px_rgba(59,130,246,0.5)]"
                    >
                      <div className="relative h-36 overflow-hidden">
                        <img
                          src={lugar.imagenes[0]}
                          alt={lugar.nombre}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-3.5">
                        <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">{lugar.nombre}</h4>
                        <p className="text-xs text-slate-500 mt-1">{lugar.descripcion}</p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                /* Nivel 4: tarjeta ampliada con toda la información */
                <div className="animate-in fade-in zoom-in-95 duration-200">
                  <button
                    onClick={() => setLugarActivo(null)}
                    className="mb-3 flex items-center gap-1 text-[11px] font-black uppercase text-blue-700 hover:text-blue-900 cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" /> {t('Volver')}
                  </button>

                  <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-md">
                    <img
                      src={lugarActivo.imagenes[imagenIndex]}
                      alt={lugarActivo.nombre}
                      className="w-full h-full object-cover"
                    />
                    {lugarActivo.imagenes.length > 1 && (
                      <>
                        <button
                          onClick={() => setImagenIndex((prev) => (prev - 1 + lugarActivo.imagenes.length) % lugarActivo.imagenes.length)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-blue-600 text-white px-2.5 py-1.5 rounded-full cursor-pointer"
                          aria-label="Anterior"
                        >
                          ←
                        </button>
                        <button
                          onClick={() => setImagenIndex((prev) => (prev + 1) % lugarActivo.imagenes.length)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-blue-600 text-white px-2.5 py-1.5 rounded-full cursor-pointer"
                          aria-label="Siguiente"
                        >
                          →
                        </button>
                      </>
                    )}
                  </div>

                  <div className="mt-4">
                    <p className="text-[9px] font-black uppercase tracking-[0.25em] text-blue-600">{subcategoriaActiva.nombre} · {selectedCity}</p>
                    <h4 className="text-xl md:text-2xl font-black uppercase tracking-tight text-slate-900 mt-1">{lugarActivo.nombre}</h4>
                    <p className="text-sm text-slate-600 mt-2">{lugarActivo.descripcion}</p>
                    <p className="text-xs text-slate-500 leading-relaxed mt-2">{lugarActivo.info}</p>
                  </div>

                  <div className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-2">
                    <button
                      onClick={() => toggleGuardar(lugarActivo, subcategoriaActiva.nombre)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-[10px] font-black uppercase tracking-wide transition-all cursor-pointer ${
                        guardados.includes(lugarItemId(lugarActivo))
                          ? 'bg-blue-700 text-white'
                          : 'bg-slate-900 text-white hover:bg-blue-700'
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${guardados.includes(lugarItemId(lugarActivo)) ? 'fill-current text-[#f3c623]' : ''}`} />
                      {guardados.includes(lugarItemId(lugarActivo)) ? t('Guardado') : t('Guardar')}
                    </button>
                    <button
                      onClick={() => toggleRuta(lugarActivo, subcategoriaActiva.nombre)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-[10px] font-black uppercase tracking-wide transition-all cursor-pointer ${
                        enRuta.includes(lugarItemId(lugarActivo))
                          ? 'bg-amber-400 text-slate-900'
                          : 'bg-[#f3c623] text-slate-900 hover:bg-amber-400'
                      }`}
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      {enRuta.includes(lugarItemId(lugarActivo)) ? t('En ruta') : t('Mi ruta')}
                    </button>
                    <a
                      href={irUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-[10px] font-black uppercase tracking-wide bg-emerald-600 text-white hover:bg-emerald-700 transition-all"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> {t('Ir')}
                    </a>
                    <button
                      onClick={() => setTransporteAbierto(!transporteAbierto)}
                      className="flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-[10px] font-black uppercase tracking-wide bg-[#0057a4] text-white hover:bg-[#004b8d] transition-all cursor-pointer"
                    >
                      <CarFront className="w-3.5 h-3.5" /> {t('Transporte')}
                    </button>
                    <a
                      href={rutaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="col-span-2 sm:col-span-1 flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-[10px] font-black uppercase tracking-wide bg-[#c1121f] text-white hover:bg-[#a10f1b] transition-all"
                    >
                      <MapPin className="w-3.5 h-3.5" /> {t('Ruta')}
                    </a>
                  </div>

                  {transporteAbierto && (
                    <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 animate-in fade-in duration-200">
                      <p className="text-[9px] font-black uppercase tracking-[0.22em] text-slate-500">{t('Transporte')}</p>
                      <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <a href="https://m.uber.com/looking?pickup=my_location" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-[9px] font-black uppercase text-slate-700 hover:border-slate-300 transition-all">
                          <CarFront className="w-3.5 h-3.5" /> Uber
                        </a>
                        <a href="https://web.didiglobal.com/co/pasajero/" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-white py-2 text-[9px] font-black uppercase text-red-700 hover:border-red-300 transition-all">
                          <CarFront className="w-3.5 h-3.5" /> Didi
                        </a>
                        <a href={`${rutaUrl}&travelmode=driving`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 rounded-xl border border-amber-200 bg-white py-2 text-[9px] font-black uppercase text-amber-700 hover:border-amber-300 transition-all">
                          <CarFront className="w-3.5 h-3.5" /> Taxi
                        </a>
                        <a href={`${rutaUrl}&travelmode=transit`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-white py-2 text-[9px] font-black uppercase text-emerald-700 hover:border-emerald-300 transition-all">
                          <BusFront className="w-3.5 h-3.5" /> {t('Transmilenio')}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
