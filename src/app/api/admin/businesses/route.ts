import { ObjectId } from 'mongodb';
import { NextResponse } from 'next/server';
import clientPromise, { MONGODB_DATABASE } from '@/lib/mongodb';
import { getAdminSessionEmail } from '@/lib/adminAuth';
import { normalizeBusinessCity, validateBusinessInput, type BusinessInput } from '@/lib/businesses';

interface BusinessDocument extends BusinessInput {
  _id?: ObjectId;
  cityKey: string;
  createdAt: Date;
  updatedAt: Date;
}

function serializeBusiness(business: BusinessDocument) {
  const fields: Record<string, unknown> = { ...business };
  delete fields._id;
  delete fields.cityKey;
  fields.id = business._id?.toString() ?? '';
  return fields;
}

export async function GET() {
  if (!(await getAdminSessionEmail())) {
    return NextResponse.json({ error: 'Se requiere acceso administrativo.' }, { status: 401 });
  }

  try {
    const client = await clientPromise;
    const businesses = await client.db(MONGODB_DATABASE)
      .collection<BusinessDocument>('businesses')
      .find({})
      .sort({ updatedAt: -1 })
      .toArray();
    return NextResponse.json({ businesses: businesses.map(serializeBusiness) });
  } catch (error) {
    console.error('Error al consultar negocios:', error);
    return NextResponse.json({ error: 'No se pudieron consultar los negocios.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await getAdminSessionEmail())) {
    return NextResponse.json({ error: 'Se requiere acceso administrativo.' }, { status: 401 });
  }

  try {
    const result = validateBusinessInput(await request.json());
    if (!result.data) {
      return NextResponse.json({ error: 'Revisa los datos del formulario.', fields: result.errors }, { status: 400 });
    }

    const now = new Date();
    const document: Omit<BusinessDocument, '_id'> = {
      ...result.data,
      cityKey: normalizeBusinessCity(result.data.city),
      createdAt: now,
      updatedAt: now,
    };
    const client = await clientPromise;
    const inserted = await client.db(MONGODB_DATABASE)
      .collection<BusinessDocument>('businesses')
      .insertOne(document);
    return NextResponse.json({ id: inserted.insertedId.toString() }, { status: 201 });
  } catch (error) {
    console.error('Error al registrar negocio:', error);
    return NextResponse.json({ error: 'No se pudo registrar el negocio.' }, { status: 500 });
  }
}