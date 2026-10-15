import { ObjectId } from 'mongodb';
import { NextResponse } from 'next/server';
import clientPromise, { MONGODB_DATABASE } from '@/lib/mongodb';
import { getAdminSessionEmail } from '@/lib/adminAuth';
import { normalizeBusinessCity, validateBusinessInput, type BusinessInput } from '@/lib/businesses';

interface BusinessDocument extends BusinessInput {
  _id: ObjectId;
  cityKey: string;
  createdAt: Date;
  updatedAt: Date;
}

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, context: RouteContext) {
  if (!(await getAdminSessionEmail())) {
    return NextResponse.json({ error: 'Se requiere acceso administrativo.' }, { status: 401 });
  }

  const { id } = await context.params;
  if (!ObjectId.isValid(id)) return NextResponse.json({ error: 'Identificador no válido.' }, { status: 400 });

  try {
    const result = validateBusinessInput(await request.json());
    if (!result.data) {
      return NextResponse.json({ error: 'Revisa los datos del formulario.', fields: result.errors }, { status: 400 });
    }

    const client = await clientPromise;
    const update = await client.db(MONGODB_DATABASE).collection<BusinessDocument>('businesses').updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          ...result.data,
          cityKey: normalizeBusinessCity(result.data.city),
          updatedAt: new Date(),
        },
      }
    );
    if (update.matchedCount === 0) return NextResponse.json({ error: 'Negocio no encontrado.' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error al actualizar negocio:', error);
    return NextResponse.json({ error: 'No se pudo actualizar el negocio.' }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  if (!(await getAdminSessionEmail())) {
    return NextResponse.json({ error: 'Se requiere acceso administrativo.' }, { status: 401 });
  }

  const { id } = await context.params;
  if (!ObjectId.isValid(id)) return NextResponse.json({ error: 'Identificador no válido.' }, { status: 400 });

  try {
    const client = await clientPromise;
    const deleted = await client.db(MONGODB_DATABASE).collection<BusinessDocument>('businesses')
      .deleteOne({ _id: new ObjectId(id) });
    if (deleted.deletedCount === 0) return NextResponse.json({ error: 'Negocio no encontrado.' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error al eliminar negocio:', error);
    return NextResponse.json({ error: 'No se pudo eliminar el negocio.' }, { status: 500 });
  }
}