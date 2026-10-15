import { describe, expect, it } from 'vitest';
import { hashPassword, verifyPassword } from './passwords';
import { filterServicesByCategory, normalizeCatalogValue } from './serviceFilters';
import { normalizeBusinessCity, toPublicBusiness, validateBusinessInput, type BusinessRecord } from './businesses';
import { verifyAdminCredentials } from './adminAuth';

const sampleServices = [
  { id: 1, category: 'hoteles', tag: 'Top 1 Hotel' },
  { id: 2, category: 'restaurantes', tag: 'Música en Vivo' },
  { id: 3, category: 'sitios_historicos', tag: 'Patrimonio' },
  { id: 4, category: 'geniales', tag: 'Bar Genial' },
  { id: 5, category: 'teatros', tag: 'Conciertos' },
  { id: 6, category: 'hostal', tag: 'Alojamiento' },
  { id: 7, category: 'parques', tag: 'Naturaleza' },
];

describe('filterServicesByCategory', () => {
  it('matches category aliases regardless of case or accents', () => {
    expect(filterServicesByCategory(sampleServices, 'HOTEL').map(({ id }) => id)).toEqual([1, 6]);
    expect(filterServicesByCategory(sampleServices, 'restaurante').map(({ id }) => id)).toEqual([2]);
    expect(filterServicesByCategory(sampleServices, 'SITIOS HISTÓRICOS').map(({ id }) => id)).toEqual([3]);
    expect(filterServicesByCategory(sampleServices, 'Eventos').map(({ id }) => id)).toEqual([5]);
    expect(filterServicesByCategory(sampleServices, 'Atracciones').map(({ id }) => id)).toEqual([3, 4, 7]);
    expect(filterServicesByCategory(sampleServices, 'Gastronomía').map(({ id }) => id)).toEqual([2]);
    expect(filterServicesByCategory(sampleServices, 'Alojamiento').map(({ id }) => id)).toEqual([1, 6]);
    expect(filterServicesByCategory(sampleServices, 'Fuga aventurera').map(({ id }) => id)).toEqual([7]);
  });

  it('returns every item when no category is selected', () => {
    expect(filterServicesByCategory(sampleServices, '')).toEqual(sampleServices);
  });

  it('normalizes accented destination names', () => {
    expect(normalizeCatalogValue('Bogotá')).toBe('bogota');
  });
});

describe('business validation', () => {
  const validBusiness = {
    name: 'Restaurante de prueba',
    category: 'gastronomia',
    city: 'Bogotá',
    address: 'Carrera 1 # 2-3',
    ownerName: 'Responsable',
    ownerEmail: 'responsable@example.com',
    cuisineType: 'Comida colombiana',
    latitude: 4.6097,
    longitude: -74.0817,
  };

  it('requires business-specific fields and paired coordinates', () => {
    const result = validateBusinessInput(validBusiness);
    expect(result.data?.category).toBe('gastronomia');
    expect(result.data?.cuisineType).toBe('Comida colombiana');

    const missingCuisine = validateBusinessInput({ ...validBusiness, cuisineType: '' });
    expect(missingCuisine.errors.cuisineType).toBeTruthy();

    const partialCoordinates = validateBusinessInput({ ...validBusiness, longitude: undefined });
    expect(partialCoordinates.errors.latitude).toBeTruthy();
  });

  it('requires accommodation type and normalizes city names', () => {
    const result = validateBusinessInput({
      ...validBusiness,
      category: 'alojamiento',
      cuisineType: '',
      accommodationType: 'Hotel',
    });
    expect(result.data?.accommodationType).toBe('Hotel');
    expect(normalizeBusinessCity(' Bogotá ')).toBe('bogota');
  });

  it('keeps responsible contact details out of the public business record', () => {
    const validated = validateBusinessInput(validBusiness).data;
    if (!validated) throw new Error('Expected valid business test data.');
    const publicBusiness = toPublicBusiness({
      ...validated,
      id: 'business-id',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } satisfies BusinessRecord);

    expect(publicBusiness).not.toHaveProperty('ownerName');
    expect(publicBusiness).not.toHaveProperty('ownerEmail');
    expect(publicBusiness.name).toBe(validBusiness.name);
  });
});

describe('admin access', () => {
  it('accepts only the server-configured administrator credentials', () => {
    const previousValues = {
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      secret: process.env.AUTH_SESSION_SECRET,
    };

    process.env.ADMIN_EMAIL = 'admin@example.com';
    process.env.ADMIN_PASSWORD = 'A-private-password-2026!';
    process.env.AUTH_SESSION_SECRET = 'a'.repeat(32);
    expect(verifyAdminCredentials('ADMIN@example.com', 'A-private-password-2026!')).toBe(true);
    expect(verifyAdminCredentials('other@example.com', 'A-private-password-2026!')).toBe(false);
    expect(verifyAdminCredentials('admin@example.com', 'wrong-password')).toBe(false);

    if (previousValues.email === undefined) delete process.env.ADMIN_EMAIL;
    else process.env.ADMIN_EMAIL = previousValues.email;
    if (previousValues.password === undefined) delete process.env.ADMIN_PASSWORD;
    else process.env.ADMIN_PASSWORD = previousValues.password;
    if (previousValues.secret === undefined) delete process.env.AUTH_SESSION_SECRET;
    else process.env.AUTH_SESSION_SECRET = previousValues.secret;
  });
});

describe('password hashing', () => {
  it('stores a salted hash and verifies only the matching password', async () => {
    const storedHash = await hashPassword('Colombia2026!');

    expect(storedHash).toMatch(/^scrypt\$32768\$/);
    expect(storedHash).not.toContain('Colombia2026!');
    await expect(verifyPassword('Colombia2026!', storedHash)).resolves.toBe(true);
    await expect(verifyPassword('incorrecta', storedHash)).resolves.toBe(false);
  });

  it('supports legacy plaintext verification for one-time migration', async () => {
    await expect(verifyPassword('Legacy2026!', 'Legacy2026!')).resolves.toBe(true);
    await expect(verifyPassword('other', 'Legacy2026!')).resolves.toBe(false);
    await expect(verifyPassword('other', null)).resolves.toBe(false);
  });
});
