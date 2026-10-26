'use client';

export interface SavedPlaceItem {
  id: string;
  title: string;
  category: string;
  city: string;
  image?: string;
  description?: string;
  link?: string;
  address?: string;
}

export const SAVED_KEY = 'travel_colombia_saved';
export const ROUTE_KEY = 'travel_colombia_route';

export function getSavedPlaces(): SavedPlaceItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isPlaceSaved(id: string): boolean {
  if (typeof window === 'undefined') return false;
  const list = getSavedPlaces();
  return list.some((item) => item.id === id);
}

export function toggleSavedPlace(item: SavedPlaceItem): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const list = getSavedPlaces();
    const index = list.findIndex((entry) => entry.id === item.id);
    let isNowSaved = false;
    if (index > -1) {
      list.splice(index, 1);
      isNowSaved = false;
    } else {
      list.unshift(item);
      isNowSaved = true;
    }
    localStorage.setItem(SAVED_KEY, JSON.stringify(list));
    window.dispatchEvent(
      new CustomEvent('saved-places-changed', {
        detail: { id: item.id, isSaved: isNowSaved, list },
      })
    );
    return isNowSaved;
  } catch {
    return false;
  }
}

export function removeSavedPlace(id: string): void {
  if (typeof window === 'undefined') return;
  try {
    const list = getSavedPlaces().filter((entry) => entry.id !== id);
    localStorage.setItem(SAVED_KEY, JSON.stringify(list));
    window.dispatchEvent(
      new CustomEvent('saved-places-changed', {
        detail: { id, isSaved: false, list },
      })
    );
  } catch {
    // ignore
  }
}

export function getSavedRoutes(): SavedPlaceItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(ROUTE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isPlaceInRoute(id: string): boolean {
  if (typeof window === 'undefined') return false;
  const list = getSavedRoutes();
  return list.some((item) => item.id === id);
}

export function toggleSavedRoute(item: SavedPlaceItem): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const list = getSavedRoutes();
    const index = list.findIndex((entry) => entry.id === item.id);
    let isNowInRoute = false;
    if (index > -1) {
      list.splice(index, 1);
      isNowInRoute = false;
    } else {
      list.push(item);
      isNowInRoute = true;
    }
    localStorage.setItem(ROUTE_KEY, JSON.stringify(list));
    window.dispatchEvent(
      new CustomEvent('saved-routes-changed', {
        detail: { id: item.id, isInRoute: isNowInRoute, list },
      })
    );
    return isNowInRoute;
  } catch {
    return false;
  }
}

export function removeSavedRoute(id: string): void {
  if (typeof window === 'undefined') return;
  try {
    const list = getSavedRoutes().filter((entry) => entry.id !== id);
    localStorage.setItem(ROUTE_KEY, JSON.stringify(list));
    window.dispatchEvent(
      new CustomEvent('saved-routes-changed', {
        detail: { id, isInRoute: false, list },
      })
    );
  } catch {
    // ignore
  }
}

