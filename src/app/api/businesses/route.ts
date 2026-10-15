import { NextResponse } from 'next/server';
import clientPromise, { MONGODB_DATABASE } from '@/lib/mongodb';
import { normalizeBusinessCity, toPublicBusiness, type BusinessInput } from '@/lib/businesses';
import { ObjectId, type Filter } from 'mongodb';

interface BusinessDocument extends BusinessInput {
  _id: ObjectId;
  cityKey: string;
  createdAt: Date;
  updatedAt: Date;
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const city = url.searchParams.get('city')?.trim();
    const filter: Filter<BusinessDocument> = city
      ? { status: 'published', cityKey: normalizeBusinessCity(city) }
      : { status: 'published' };
    const client = await clientPromise;
    const businesses = await client.db(MONGODB_DATABASE)
      .collection<BusinessDocument>('businesses')
      .find(filter)
      .sort({ name: 1 })
      .toArray();

    return NextResponse.json({
      businesses: businesses.map((business) => toPublicBusiness({
        ...business,
        id: business._id.toString(),
        createdAt: business.createdAt.toISOString(),
        updatedAt: business.updatedAt.toISOString(),
      })),
    });
  } catch (error) {
    console.error('Error al consultar el catálogo público:', error);
    return NextResponse.json({ error: 'No se pudo consultar el catálogo.' }, { status: 500 });
  }
}