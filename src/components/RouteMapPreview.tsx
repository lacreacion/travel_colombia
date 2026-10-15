'use client';

import { useEffect, useRef, useState } from 'react';
import type { LayerGroup, Map as LeafletMap } from 'leaflet';

export interface RouteCoordinate {
  latitude: number;
  longitude: number;
}

export interface RoutePoint extends RouteCoordinate {
  name: string;
  address: string;
}

export interface RouteDetails {
  origin: RoutePoint;
  destination: RoutePoint;
  distanceKm: number;
  durationMinutes: number;
}

export interface RouteState {
  status: 'loading' | 'ready' | 'error';
  route: RouteDetails | null;
  message: string;
}

interface Props {
  businessName: string;
  city: string;
  coordinates?: RouteCoordinate;
  onRouteChange: (state: RouteState) => void;
}

export const ROUTE_ORIGIN: RoutePoint = {
  latitude: 4.7086512,
  longitude: -74.1044854,
  name: 'KFC Quirigua',
  address: 'Tv. 94 #82a-07, Bogotá, Colombia'
};

const geocodedPlaces = new Map<string, RoutePoint>();

async function findDestination(
  businessName: string,
  city: string,
  coordinates?: RouteCoordinate,
  signal?: AbortSignal
): Promise<RoutePoint> {
  if (coordinates) {
    return {
      ...coordinates,
      name: businessName,
      address: `${businessName}, ${city}, Colombia`
    };
  }

  const key = `${businessName}, ${city}, Colombia`;
  const cachedPlace = geocodedPlaces.get(key);
  if (cachedPlace) return cachedPlace;

  const params = new URLSearchParams({ format: 'jsonv2', limit: '1', q: key });
  const response = await fetch(`https://nominatim.openstreetmap.org/search?${params}`, {
    headers: { 'Accept-Language': 'es' },
    signal
  });
  if (!response.ok) throw new Error('No se pudo buscar el negocio en el mapa.');

  const results = await response.json() as { lat: string; lon: string; display_name: string }[];
  const match = results[0];
  if (!match) throw new Error(`No se encontró una ubicación verificable para ${businessName}.`);

  const place: RoutePoint = {
    latitude: Number(match.lat),
    longitude: Number(match.lon),
    name: businessName,
    address: match.display_name
  };
  geocodedPlaces.set(key, place);
  return place;
}

export default function RouteMapPreview({ businessName, city, coordinates, onRouteChange }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const routeLayerRef = useRef<LayerGroup | null>(null);
  const callbackRef = useRef(onRouteChange);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    callbackRef.current = onRouteChange;
  }, [onRouteChange]);

  useEffect(() => {
    let isMounted = true;
    let map: LeafletMap | null = null;

    void import('leaflet').then((leaflet) => {
      if (!isMounted || !containerRef.current) return;

      map = leaflet.map(containerRef.current, { zoomControl: false }).setView(
        [ROUTE_ORIGIN.latitude, ROUTE_ORIGIN.longitude],
        13
      );
      leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);
      routeLayerRef.current = leaflet.layerGroup().addTo(map);
      mapRef.current = map;
      setMapReady(true);
    });

    return () => {
      isMounted = false;
      map?.remove();
      mapRef.current = null;
      routeLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapReady) return;

    const controller = new AbortController();
    callbackRef.current({ status: 'loading', route: null, message: 'Calculando ruta...' });
    routeLayerRef.current?.clearLayers();

    const calculateRoute = async () => {
      try {
        const destination = await findDestination(businessName, city, coordinates, controller.signal);
        const origin = ROUTE_ORIGIN;
        const routeUrl = `https://router.project-osrm.org/route/v1/driving/${origin.longitude},${origin.latitude};${destination.longitude},${destination.latitude}?overview=full&geometries=geojson`;
        const response = await fetch(routeUrl, { signal: controller.signal });
        if (!response.ok) throw new Error('No se pudo calcular la ruta en carro.');

        const result = await response.json() as {
          code: string;
          routes?: { distance: number; duration: number; geometry: { coordinates: [number, number][] } }[];
        };
        const route = result.routes?.[0];
        if (result.code !== 'Ok' || !route) throw new Error('No hay una ruta disponible para este destino.');

        const details: RouteDetails = {
          origin,
          destination,
          distanceKm: route.distance / 1000,
          durationMinutes: route.duration / 60
        };

        const leaflet = await import('leaflet');
        const routeLayer = routeLayerRef.current;
        const map = mapRef.current;
        if (!routeLayer || !map || controller.signal.aborted) return;

        routeLayer.clearLayers();
        const line = leaflet.polyline(
          route.geometry.coordinates.map(([longitude, latitude]) => [latitude, longitude]),
          { color: '#0057a4', weight: 6, opacity: 0.9 }
        ).addTo(routeLayer);
        leaflet.circleMarker([origin.latitude, origin.longitude], {
          radius: 8, color: '#ffffff', weight: 3, fillColor: '#0057a4', fillOpacity: 1
        }).bindTooltip(origin.name).addTo(routeLayer);
        leaflet.circleMarker([destination.latitude, destination.longitude], {
          radius: 9, color: '#ffffff', weight: 3, fillColor: '#c1121f', fillOpacity: 1
        }).bindTooltip(destination.name).addTo(routeLayer);
        map.fitBounds(line.getBounds(), { padding: [36, 36] });
        callbackRef.current({ status: 'ready', route: details, message: '' });
      } catch (error) {
        if (controller.signal.aborted) return;
        const message = error instanceof Error ? error.message : 'No se pudo calcular la ruta.';
        callbackRef.current({ status: 'error', route: null, message });
      }
    };

    void calculateRoute();
    return () => controller.abort();
  }, [businessName, city, coordinates?.latitude, coordinates?.longitude, mapReady]);

  return <div ref={containerRef} className="absolute inset-0 z-0" aria-label={`Mapa de ruta hacia ${businessName}`} />;
}