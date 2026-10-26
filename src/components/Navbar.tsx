'use client';
import React, { useState, useEffect } from 'react';
import { User, Search, ChevronDown, Globe, Menu, X } from 'lucide-react';
import Link from 'next/link';
import AuthModalLogin from './AuthModalLogin';
import UserProfileLogin from './UserProfileLogin';
import InfoModalLogin from './InfoModalLogin';
import { useLanguage, type Language } from './LanguageProvider';
import { CIUDADES_COLOMBIA } from '@/data/ciudades';

interface NavbarProps {
  currentCity?: string;
}

const aboutInfoData: Record<string, { title: string; content: string }> = {
  "Misión": {
    title: "Nuestra Misión",
    content: "Promover y facilitar el turismo en Colombia conectando a los viajeros con la riqueza cultural, natural y gastronómica de cada región, ofreciendo herramientas digitales innovadoras y accesibles para planificar experiencias inolvidables."
  },
  "Visión": {
    title: "Nuestra Visión",
    content: "Convertirnos en la plataforma digital líder en el turismo nacional de Colombia, reconocidos por impulsar el desarrollo local sostenible y brindar una experiencia de usuario excepcional e inspiradora."
  },
  "Historia": {
    title: "Nuestra Historia",
    content: "Viaja Colombia nació de la pasión por descubrir y compartir la increíble diversidad de nuestro país. Comenzó como un proyecto enfocado en conectar al viajero con rincones mágicos y tradiciones locales."
  },
  "Impacto Local": {
    title: "Impacto Local",
    content: "Trabajamos de la mano con guías locales, pequeños hoteles, artesanos y restaurantes tradicionales, garantizando que el turismo genere un impacto económico positivo y directo en las comunidades."
  }
};

const SERVICIOS_LISTA = [
  "Sitios históricos", "Eventos", "Atracciones", "Gastronomía", "Alojamiento", "Fuga aventurera"
];

export default function Navbar({ currentCity = "Bogotá" }: NavbarProps) {
  const { language, setLanguage, t } = useLanguage();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<'ciudades' | 'visita' | 'quienes' | null>(null);
  const [activeInfoModal, setActiveInfoModal] = useState<{ title: string; content: string } | null>(null);

  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    const refreshSession = async () => {
      try {
        const response = await fetch('/api/auth/session', { cache: 'no-store' });
        const data = await response.json();
        setUser(response.ok ? data.user : null);
      } catch {
        setUser(null);
      }
    };

    void refreshSession();
    window.addEventListener('auth-session-changed', refreshSession);
    return () => window.removeEventListener('auth-session-changed', refreshSession);
  }, []);

  const changeLanguage = (langCode: Language) => {
    setLanguage(langCode);
  };

  const handleUserClick = () => {
    if (user) {
      setIsProfileOpen(true); 
    } else {
      setIsLoginOpen(true);   
    }
  };

  const seleccionarCiudadNavbar = (ciudad: string) => {
    window.dispatchEvent(new CustomEvent('ir-a-sesion4', { 
      detail: { ciudad, servicio: null } 
    }));
  };

  const seleccionarServicioNavbar = (servicio: string) => {
    window.dispatchEvent(new CustomEvent('ir-a-sesion4', { 
      detail: { ciudad: currentCity, servicio: servicio.toUpperCase() } 
    }));
  };

  const irAContacto = (e: React.MouseEvent) => {
    e.preventDefault();
    const seccionContacto = document.getElementById('sesion-5-contacto');
    if (seccionContacto) {
      seccionContacto.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.dispatchEvent(new CustomEvent('ir-a-sesion5'));
    }
  };

  const irAInicio = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.dispatchEvent(new CustomEvent('reset-hero'));
  };

  return (
    <>
      <nav className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-[1440px] bg-black/60 backdrop-blur-lg border border-white/15 shadow-2xl rounded-full px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 flex items-center justify-between z-50">
        
        {/* Lado Izquierdo: Marca */}
        <div className="flex-initial">
          <Link href="/" onClick={irAInicio} className="flex items-center gap-2 cursor-pointer select-none">
            <span className="text-xl font-black tracking-tighter text-white">
              <span
                style={{
                  backgroundImage: 'linear-gradient(to bottom, #FCD116 0%, #FCD116 40%, #003893 40%, #003893 65%, #E8112D 65%, #E8112D 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                  WebkitTextStroke: '1px #ffee00',
                  paintOrder: 'stroke fill',
                } as React.CSSProperties}
              >
                VIAJA
              </span>
              <span className="text-[#ffee00] drop-shadow-[0_0_10px_rgba(255,238,0,0.6)]">COLOMBIA</span>
            </span>
          </Link>
        </div>

        {/* Centro: Navegación Principal */}
        <div className="hidden lg:flex items-center justify-center gap-6 xl:gap-8 text-[11px] font-bold text-white tracking-[0.2em] flex-grow mx-4">
          
          <a href="#" onClick={irAInicio} className="hover:text-[#ffee00] hover:drop-shadow-[0_0_8px_rgba(255,238,0,0.6)] transition-all cursor-pointer">
            {t('INICIO')}
          </a>
          
          {/* Ciudades */}
          <div className="group relative py-2">
            <button className="hover:text-[#ffee00] hover:drop-shadow-[0_0_8px_rgba(255,238,0,0.6)] flex items-center gap-1 cursor-pointer transition-all outline-none">
              {t('CIUDADES')} <ChevronDown size={13} className="group-hover:rotate-180 transition-transform opacity-60" />
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 hidden group-hover:block pt-3">
              <ul className="bg-zinc-800/95 backdrop-blur-2xl border border-zinc-700/65 rounded-2xl p-4 min-w-[200px] max-h-[380px] overflow-y-auto shadow-2xl space-y-1">
                {CIUDADES_COLOMBIA.map(({ id, nombre }) => (
                  <li 
                    key={id} 
                    onClick={() => seleccionarCiudadNavbar(nombre)}
                    className="text-white/80 hover:text-[#ffee00] hover:bg-zinc-700/50 p-2 rounded-lg text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-all"
                  >
                    {nombre}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Servicios */}
          <div className="group relative py-2">
            <button className="hover:text-[#ffee00] hover:drop-shadow-[0_0_8px_rgba(255,238,0,0.6)] flex items-center gap-1 cursor-pointer transition-all outline-none">
              {t('VISITA')} <ChevronDown size={13} className="group-hover:rotate-180 transition-transform opacity-60" />
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 hidden group-hover:block pt-3">
              <ul className="bg-zinc-800/95 backdrop-blur-2xl border border-zinc-700/65 rounded-2xl p-4 min-w-[200px] max-h-[380px] overflow-y-auto shadow-2xl space-y-1">
                {SERVICIOS_LISTA.map((serv) => (
                  <li 
                    key={serv} 
                    onClick={() => seleccionarServicioNavbar(serv)}
                    className="text-white/80 hover:text-[#ffee00] hover:bg-zinc-700/50 p-2 rounded-lg text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-all"
                  >
                    {t(serv)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Quiénes Somos */}
          <div className="group relative py-2">
            <button className="hover:text-[#ffee00] hover:drop-shadow-[0_0_8px_rgba(255,238,0,0.6)] flex items-center gap-1 cursor-pointer transition-all outline-none">
              {t('QUIENES SOMOS')} <ChevronDown size={13} className="group-hover:rotate-180 transition-transform opacity-60" />
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 hidden group-hover:block pt-3">
              <ul className="bg-zinc-800/95 backdrop-blur-2xl border border-zinc-700/65 rounded-2xl p-4 min-w-[200px] shadow-2xl space-y-1">
                {["Misión", "Visión", "Historia", "Impacto Local"].map((opt) => (
                  <li 
                    key={opt} 
                    onClick={() => setActiveInfoModal(aboutInfoData[opt])}
                    className="text-white/80 hover:text-[#ffee00] hover:bg-zinc-700/50 p-2 rounded-lg text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-all"
                  >
                    {t(opt)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <a href="#contacto" onClick={irAContacto} className="hover:text-[#ffee00] hover:drop-shadow-[0_0_8px_rgba(255,238,0,0.6)] transition-all whitespace-nowrap cursor-pointer">
            {t('CONTACTO')}
          </a>
        </div>

        {/* Lado Derecho: Redes e Iconos */}
        <div className="flex-initial flex items-center justify-end gap-5">
          <div className="hidden sm:flex items-center gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#ffee00] hover:drop-shadow-[0_0_8px_rgba(255,238,0,0.6)] transition-all p-1" title="Facebook">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>

            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#ffee00] hover:drop-shadow-[0_0_8px_rgba(255,238,0,0.6)] transition-all p-1" title="Instagram">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
          </div>

          <span className="hidden sm:inline-block h-4 w-[1px] bg-white/20" />

          {/* Selector de Idiomas */}
          <div className="relative">
            <button 
              type="button"
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="p-2 text-white/80 hover:text-[#ffee00] hover:drop-shadow-[0_0_8px_rgba(255,238,0,0.6)] transition-all cursor-pointer flex items-center gap-1 outline-none"
            >
              <Globe size={18} />
            </button>
            {isLangOpen && (
              <div className="absolute right-0 mt-3 w-44 bg-zinc-800/95 backdrop-blur-2xl border border-zinc-700/65 rounded-2xl p-2 shadow-2xl z-50 space-y-1">
                <div className="text-[10px] font-bold text-[#ffee00] px-3 py-1 uppercase tracking-wider">{t('Idioma')}</div>
                <button onClick={() => { changeLanguage('es'); setIsLangOpen(false); }} aria-pressed={language === 'es'} className="w-full text-left text-white/80 hover:text-[#ffee00] hover:bg-zinc-700/50 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer">🇪🇸 Español</button>
                <button onClick={() => { changeLanguage('en'); setIsLangOpen(false); }} aria-pressed={language === 'en'} className="w-full text-left text-white/80 hover:text-[#ffee00] hover:bg-zinc-700/50 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer">🇺🇸 English</button>
                <button onClick={() => { changeLanguage('fr'); setIsLangOpen(false); }} aria-pressed={language === 'fr'} className="w-full text-left text-white/80 hover:text-[#ffee00] hover:bg-zinc-700/50 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer">🇫🇷 Français</button>
                <button onClick={() => { changeLanguage('de'); setIsLangOpen(false); }} aria-pressed={language === 'de'} className="w-full text-left text-white/80 hover:text-[#ffee00] hover:bg-zinc-700/50 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer">🇩🇪 Deutsch</button>
                <button onClick={() => { changeLanguage('pt'); setIsLangOpen(false); }} aria-pressed={language === 'pt'} className="w-full text-left text-white/80 hover:text-[#ffee00] hover:bg-zinc-700/50 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer">🇧🇷 Português</button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isSearchOpen && (
              <input type="text" placeholder={t('BUSCAR...')} autoFocus className="bg-white/10 border border-white/10 rounded-full py-1.5 px-3 sm:px-4 text-white text-[10px] outline-none w-[110px] sm:w-[150px] focus:border-[#ffee00] focus:drop-shadow-[0_0_6px_rgba(255,238,0,0.5)] transition-all placeholder:text-white/40" />
            )}
            <Search size={18} className="text-white cursor-pointer hover:text-[#ffee00] hover:drop-shadow-[0_0_8px_rgba(255,238,0,0.6)] transition-all shrink-0" onClick={() => setIsSearchOpen(!isSearchOpen)} />
          </div>

          <span className="h-5 w-[1px] bg-white/20 shrink-0" />

          {/* Botón de Usuario */}
          <button 
            type="button" 
            onClick={handleUserClick}
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#ffee00] rounded-full cursor-pointer hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 sm:gap-2 shadow-[0_0_15px_rgba(255,238,0,0.5)] shrink-0"
            aria-label={user ? user.name : "Usuario"}
          >
            <User size={15} className="text-black" />
            {user && (
              <span className="text-black text-xs font-black uppercase tracking-wider truncate max-w-[80px] sm:max-w-[120px]">
                {user.name.split(' ')[0]}
              </span>
            )}
          </button>

          {/* Botón Hamburguesa Móvil */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-1.5 text-white/90 hover:text-[#ffee00] hover:drop-shadow-[0_0_8px_rgba(255,238,0,0.6)] transition-all cursor-pointer outline-none shrink-0"
            aria-label={isMobileMenuOpen ? t('Cerrar menú') : t('Abrir menú')}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Menú Móvil Desplegable */}
      {isMobileMenuOpen && (
        <>
          {/* Fondo difuminado oscuro */}
          <div 
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-md z-40 lg:hidden animate-in fade-in duration-200" 
          />

          {/* Panel móvil */}
          <div className="fixed top-20 left-3 right-3 sm:left-6 sm:right-6 max-h-[82vh] bg-zinc-950/95 backdrop-blur-2xl border border-zinc-700/80 rounded-3xl p-5 shadow-2xl z-50 flex flex-col gap-3 text-white overflow-y-auto overscroll-contain animate-in fade-in zoom-in-95 duration-200 lg:hidden">
            
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <span className="text-xs font-black tracking-widest uppercase text-[#ffee00]">
                {t('MENÚ')} · VIAJA COLOMBIA
              </span>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1.5 rounded-full bg-zinc-800/80 text-white/80 hover:text-white cursor-pointer"
                aria-label="Cerrar menú móvil"
              >
                <X size={18} />
              </button>
            </div>

            {/* Enlace Inicio */}
            <button
              onClick={(e) => {
                irAInicio(e);
                setIsMobileMenuOpen(false);
              }}
              className="text-left py-2.5 px-3 rounded-xl hover:bg-zinc-800 text-sm font-bold uppercase tracking-wider text-white hover:text-[#ffee00] transition-colors cursor-pointer"
            >
              {t('INICIO')}
            </button>

            {/* Acordeón Ciudades */}
            <div className="border border-zinc-800/80 rounded-2xl overflow-hidden bg-zinc-900/60">
              <button
                onClick={() => setMobileSubmenu(mobileSubmenu === 'ciudades' ? null : 'ciudades')}
                className="w-full flex items-center justify-between py-3 px-4 text-sm font-bold uppercase tracking-wider text-white hover:text-[#ffee00] transition-colors cursor-pointer"
              >
                <span>{t('CIUDADES')} ({currentCity})</span>
                <ChevronDown size={16} className={`transition-transform duration-200 ${mobileSubmenu === 'ciudades' ? 'rotate-180 text-[#ffee00]' : 'text-white/60'}`} />
              </button>
              {mobileSubmenu === 'ciudades' && (
                <div className="p-2 pt-0 max-h-56 overflow-y-auto space-y-1 border-t border-zinc-800/60">
                  {CIUDADES_COLOMBIA.map(({ id, nombre }) => (
                    <button
                      key={id}
                      onClick={() => {
                        seleccionarCiudadNavbar(nombre);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full text-left p-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        currentCity.toLowerCase() === nombre.toLowerCase()
                          ? 'bg-[#ffee00] text-black font-black'
                          : 'text-white/80 hover:bg-zinc-800 hover:text-[#ffee00]'
                      }`}
                    >
                      {nombre}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Acordeón Visita / Servicios */}
            <div className="border border-zinc-800/80 rounded-2xl overflow-hidden bg-zinc-900/60">
              <button
                onClick={() => setMobileSubmenu(mobileSubmenu === 'visita' ? null : 'visita')}
                className="w-full flex items-center justify-between py-3 px-4 text-sm font-bold uppercase tracking-wider text-white hover:text-[#ffee00] transition-colors cursor-pointer"
              >
                <span>{t('VISITA')}</span>
                <ChevronDown size={16} className={`transition-transform duration-200 ${mobileSubmenu === 'visita' ? 'rotate-180 text-[#ffee00]' : 'text-white/60'}`} />
              </button>
              {mobileSubmenu === 'visita' && (
                <div className="p-2 pt-0 max-h-56 overflow-y-auto space-y-1 border-t border-zinc-800/60">
                  {SERVICIOS_LISTA.map((serv) => (
                    <button
                      key={serv}
                      onClick={() => {
                        seleccionarServicioNavbar(serv);
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full text-left p-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white/80 hover:bg-zinc-800 hover:text-[#ffee00] transition-colors cursor-pointer"
                    >
                      {t(serv)}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Acordeón Quiénes Somos */}
            <div className="border border-zinc-800/80 rounded-2xl overflow-hidden bg-zinc-900/60">
              <button
                onClick={() => setMobileSubmenu(mobileSubmenu === 'quienes' ? null : 'quienes')}
                className="w-full flex items-center justify-between py-3 px-4 text-sm font-bold uppercase tracking-wider text-white hover:text-[#ffee00] transition-colors cursor-pointer"
              >
                <span>{t('QUIENES SOMOS')}</span>
                <ChevronDown size={16} className={`transition-transform duration-200 ${mobileSubmenu === 'quienes' ? 'rotate-180 text-[#ffee00]' : 'text-white/60'}`} />
              </button>
              {mobileSubmenu === 'quienes' && (
                <div className="p-2 pt-0 space-y-1 border-t border-zinc-800/60">
                  {["Misión", "Visión", "Historia", "Impacto Local"].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => {
                        setActiveInfoModal(aboutInfoData[opt]);
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full text-left p-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white/80 hover:bg-zinc-800 hover:text-[#ffee00] transition-colors cursor-pointer"
                    >
                      {t(opt)}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Enlace Contacto */}
            <button
              onClick={(e) => {
                irAContacto(e);
                setIsMobileMenuOpen(false);
              }}
              className="text-left py-2.5 px-3 rounded-xl hover:bg-zinc-800 text-sm font-bold uppercase tracking-wider text-white hover:text-[#ffee00] transition-colors cursor-pointer"
            >
              {t('CONTACTO')}
            </button>

            {/* Idiomas en móvil */}
            <div className="border-t border-zinc-800 pt-3">
              <span className="text-[10px] font-black uppercase text-[#ffee00] tracking-widest block mb-2">
                {t('Idioma')}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {[
                  { code: 'es', label: '🇪🇸 Español' },
                  { code: 'en', label: '🇺🇸 English' },
                  { code: 'fr', label: '🇫🇷 Français' },
                  { code: 'de', label: '🇩🇪 Deutsch' },
                  { code: 'pt', label: '🇧🇷 Português' },
                ].map((item) => (
                  <button
                    key={item.code}
                    onClick={() => changeLanguage(item.code as Language)}
                    className={`py-1.5 px-2.5 rounded-lg text-xs font-bold transition-all text-left cursor-pointer ${
                      language === item.code
                        ? 'bg-[#ffee00] text-black font-black'
                        : 'bg-zinc-900 text-white/80 hover:bg-zinc-800 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Redes sociales en móvil */}
            <div className="flex items-center justify-center gap-4 pt-2 border-t border-zinc-800">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#ffee00] p-2" title="Facebook">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#ffee00] p-2" title="Instagram">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>

          </div>
        </>
      )}

      {/* Modal para Misión, Visión, Historia e Impacto Local */}
      <InfoModalLogin
        isOpen={!!activeInfoModal}
        onClose={() => setActiveInfoModal(null)}
        title={activeInfoModal?.title || ''}
        content={activeInfoModal?.content || ''}
      />

      {/* Modal de Inicio de Sesión / Registro */}
      <AuthModalLogin
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={(userData) => {
          setUser(userData);
          window.dispatchEvent(new Event('auth-session-changed'));
          setIsLoginOpen(false);
        }}
      />

      {/* Panel de Perfil de Usuario (Rutas y Guardados) */}
      <UserProfileLogin 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)} 
        currentCity={currentCity} 
        user={user}
        onLogout={async () => {
          await fetch('/api/auth/logout', { method: 'POST' });
          setUser(null);
          window.dispatchEvent(new Event('auth-session-changed'));
          setIsProfileOpen(false);
        }}
      />
    </>
  );
}