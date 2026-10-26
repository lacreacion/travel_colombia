'use client';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroCarousel from '@/components/HeroCarousel';
import FiltersSesion3 from '@/components/FiltersSesion3';
import CarouselSession3 from '@/components/CarouselSession3';
import InteractiveSectionContainer from '@/components/interactive-section/InteractiveSectionContainer';
import Session5 from '@/components/Session5';
import LoginModal from '@/components/AuthModalLogin';

export default function Page() {
  const [radius, setRadius] = useState<string>("3 KM");
  const [selectedCity, setSelectedCity] = useState<string>("Bogotá");
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleOpenLogin = () => setIsLoginModalOpen(true);

    const handleIrASesion4 = (event: Event) => {
      const customEvent = event as CustomEvent<{ ciudad?: string; servicio?: string | null }>;
      if (customEvent.detail?.ciudad) {
        setSelectedCity(customEvent.detail.ciudad);
      }

      const targetElement = document.getElementById('explorador-fugas');
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: window.innerHeight * 1.5, behavior: 'smooth' });
      }
    };

    const handleIrASesion5 = () => {
      const sesion5Element = document.getElementById('sesion-5-contacto');
      if (sesion5Element) {
        sesion5Element.scrollIntoView({ behavior: 'smooth' });
      }
    };

    const handleGlobalCityChange = (event: Event) => {
      const customEvent = event as CustomEvent<{ ciudad?: string }>;
      if (customEvent.detail?.ciudad) {
        setSelectedCity(customEvent.detail.ciudad);
      }
    };

    window.addEventListener('open-login-modal', handleOpenLogin as EventListener);
    window.addEventListener('ir-a-sesion4', handleIrASesion4 as EventListener);
    window.addEventListener('ir-a-sesion5', handleIrASesion5 as EventListener);
    window.addEventListener('change-city', handleGlobalCityChange as EventListener);

    return () => {
      window.removeEventListener('open-login-modal', handleOpenLogin as EventListener);
      window.removeEventListener('ir-a-sesion4', handleIrASesion4 as EventListener);
      window.removeEventListener('ir-a-sesion5', handleIrASesion5 as EventListener);
      window.removeEventListener('change-city', handleGlobalCityChange as EventListener);
    };
  }, []);

  return (
    <main className="min-h-screen bg-white text-black flex flex-col items-center overflow-y-auto">
      <Navbar currentCity={selectedCity} />
      
      <HeroCarousel />

      <div className="w-full bg-[#FFFFFF] flex flex-col items-center gap-6 py-8 sm:py-12 px-2.5 sm:px-4">
        <FiltersSesion3 
          radius={radius}
          setRadius={setRadius}
          selectedCity={selectedCity}
          onCityChange={setSelectedCity}
        />
        <div id="explorador-fugas" className="w-full flex flex-col items-center">
          <CarouselSession3 selectedCity={selectedCity} />
        </div>

        {/* Nueva sección interactiva: Marquee de ciudades, Categorías "Aquí en [Ciudad]" y Filtros Avanzados */}
        <InteractiveSectionContainer
          selectedCity={selectedCity}
          onCityChange={setSelectedCity}
        />
      </div>

      <div id="sesion-5-contacto" className="w-full">
        <Session5 selectedCity={selectedCity} />
      </div>

      <LoginModal 
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={() => {}}
      />
    </main>
  );
}