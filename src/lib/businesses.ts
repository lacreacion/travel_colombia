export type BusinessCategory = 'gastronomia' | 'alojamiento';
export type BusinessStatus = 'draft' | 'published';

export interface BusinessInput {
  name: string;
  category: BusinessCategory;
  city: string;
  address: string;
  latitude?: number;
  longitude?: number;
  description: string;
  phone: string;
  website: string;
  instagram: string;
  facebook: string;
  cuisineType: string;
  accommodationType: string;
  imageUrl: string;
  ownerName: string;
  ownerEmail: string;
  status: BusinessStatus;
}

export interface BusinessRecord extends BusinessInput {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export type PublicBusiness = Pick<BusinessRecord,
  | 'id'
  | 'name'
  | 'category'
  | 'city'
  | 'address'
  | 'latitude'
  | 'longitude'
  | 'description'
  | 'phone'
  | 'website'
  | 'instagram'
  | 'facebook'
  | 'cuisineType'
  | 'accommodationType'
  | 'imageUrl'
>;

export function toPublicBusiness(business: BusinessRecord): PublicBusiness {
  return {
    id: business.id,
    name: business.name,
    category: business.category,
    city: business.city,
    address: business.address,
    latitude: business.latitude,
    longitude: business.longitude,
    description: business.description,
    phone: business.phone,
    website: business.website,
    instagram: business.instagram,
    facebook: business.facebook,
    cuisineType: business.cuisineType,
    accommodationType: business.accommodationType,
    imageUrl: business.imageUrl,
  };
}

export interface BusinessValidationResult {
  data: BusinessInput | null;
  errors: Partial<Record<keyof BusinessInput, string>>;
}

export function normalizeBusinessCity(city: string): string {
  return city
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

function readText(input: Record<string, unknown>, field: keyof BusinessInput, maxLength: number): string {
  const value = input[field];
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function isValidHttpUrl(value: string): boolean {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateBusinessInput(value: unknown): BusinessValidationResult {
  const errors: BusinessValidationResult['errors'] = {};
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return { data: null, errors: { name: 'Los datos del negocio no son válidos.' } };
  }

  const input = value as Record<string, unknown>;
  const category = input.category === 'gastronomia' || input.category === 'alojamiento'
    ? input.category
    : null;
  const status: BusinessStatus = input.status === 'draft' ? 'draft' : 'published';
  const name = readText(input, 'name', 120);
  const city = readText(input, 'city', 100);
  const address = readText(input, 'address', 240);
  const ownerName = readText(input, 'ownerName', 120);
  const ownerEmail = readText(input, 'ownerEmail', 254).toLowerCase();
  const cuisineType = readText(input, 'cuisineType', 100);
  const accommodationType = readText(input, 'accommodationType', 100);
  const latitudeValue = input.latitude;
  const longitudeValue = input.longitude;
  const latitude = latitudeValue === '' || latitudeValue === null || latitudeValue === undefined
    ? undefined
    : Number(latitudeValue);
  const longitude = longitudeValue === '' || longitudeValue === null || longitudeValue === undefined
    ? undefined
    : Number(longitudeValue);

  if (!name) errors.name = 'Escribe el nombre del negocio.';
  if (!category) errors.category = 'Selecciona gastronomía o alojamiento.';
  if (!city) errors.city = 'Selecciona una ciudad.';
  if (!address) errors.address = 'Escribe la dirección del negocio.';
  if (!ownerName) errors.ownerName = 'Escribe el nombre del responsable.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ownerEmail)) errors.ownerEmail = 'Escribe un correo válido del responsable.';
  if (category === 'gastronomia' && !cuisineType) errors.cuisineType = 'Especifica el tipo de comida.';
  if (category === 'alojamiento' && !accommodationType) errors.accommodationType = 'Especifica el tipo de alojamiento.';
  if (latitude !== undefined && (!Number.isFinite(latitude) || latitude < -90 || latitude > 90)) {
    errors.latitude = 'La latitud debe estar entre -90 y 90.';
  }
  if (longitude !== undefined && (!Number.isFinite(longitude) || longitude < -180 || longitude > 180)) {
    errors.longitude = 'La longitud debe estar entre -180 y 180.';
  }
  if ((latitude === undefined) !== (longitude === undefined)) {
    errors.latitude = 'Completa latitud y longitud juntas, o deja ambas vacías.';
  }

  const website = readText(input, 'website', 500);
  const instagram = readText(input, 'instagram', 500);
  const facebook = readText(input, 'facebook', 500);
  const imageUrl = readText(input, 'imageUrl', 1000);
  if (!isValidHttpUrl(website)) errors.website = 'Usa una dirección web que comience con https:// o http://.';
  if (!isValidHttpUrl(instagram)) errors.instagram = 'Usa un enlace válido de Instagram.';
  if (!isValidHttpUrl(facebook)) errors.facebook = 'Usa un enlace válido de Facebook.';
  if (!isValidHttpUrl(imageUrl)) errors.imageUrl = 'Usa un enlace de imagen que comience con https:// o http://.';

  if (Object.keys(errors).length > 0 || !category) return { data: null, errors };

  return {
    data: {
      name,
      category,
      city,
      address,
      latitude,
      longitude,
      description: readText(input, 'description', 1000),
      phone: readText(input, 'phone', 40),
      website,
      instagram,
      facebook,
      cuisineType,
      accommodationType,
      imageUrl,
      ownerName,
      ownerEmail,
      status,
    },
    errors: {},
  };
}