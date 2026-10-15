'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Building2, Check, ChevronDown, ExternalLink, LogOut, MapPin, Plus, Save, Trash2, Utensils } from 'lucide-react';
import { CIUDADES_COLOMBIA } from '@/data/ciudades';
import type { BusinessCategory, BusinessInput, BusinessRecord } from '@/lib/businesses';

interface AdminDashboardProps {
  initialAdminEmail: string | null;
}

const EMPTY_FORM: BusinessInput = {
  name: '',
  category: 'gastronomia',
  city: 'Bogotá',
  address: '',
  description: '',
  phone: '',
  website: '',
  instagram: '',
  facebook: '',
  cuisineType: '',
  accommodationType: '',
  imageUrl: '',
  ownerName: '',
  ownerEmail: '',
  status: 'published',
};

function getErrorMessage(body: unknown, fallback: string): string {
  if (body && typeof body === 'object' && 'error' in body && typeof body.error === 'string') {
    return body.error;
  }
  return fallback;
}

export default function AdminDashboard({ initialAdminEmail }: AdminDashboardProps) {
  const [adminEmail, setAdminEmail] = useState(initialAdminEmail);
  const [businesses, setBusinesses] = useState<BusinessRecord[]>([]);
  const [form, setForm] = useState<BusinessInput>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  const loadBusinesses = async () => {
    const response = await fetch('/api/admin/businesses', { cache: 'no-store' });
    const body: unknown = await response.json();
    if (!response.ok) throw new Error(getErrorMessage(body, 'No se pudieron cargar los negocios.'));
    if (body && typeof body === 'object' && 'businesses' in body && Array.isArray(body.businesses)) {
      setBusinesses(body.businesses as BusinessRecord[]);
    }
  };

  useEffect(() => {
    if (!adminEmail) return;
    void loadBusinesses().catch((loadError: unknown) => {
      setError(loadError instanceof Error ? loadError.message : 'No se pudieron cargar los negocios.');
      setAdminEmail(null);
    });
  }, [adminEmail]);

  const updateForm = <Key extends keyof BusinessInput>(key: Key, value: BusinessInput[Key]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setError('');
    setNotice('');
  };

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError('');

    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const body: unknown = await response.json();
      if (!response.ok) throw new Error(getErrorMessage(body, 'No se pudo iniciar sesión.'));
      const loggedInEmail = body && typeof body === 'object' && 'email' in body && typeof body.email === 'string'
        ? body.email
        : email.trim().toLowerCase();
      setPassword('');
      setAdminEmail(loggedInEmail);
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'No se pudo iniciar sesión.');
    } finally {
      setBusy(false);
    }
  };

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');

    try {
      const response = await fetch(editingId ? `/api/admin/businesses/${editingId}` : '/api/admin/businesses', {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const body: unknown = await response.json();
      if (!response.ok) throw new Error(getErrorMessage(body, 'No se pudo guardar el negocio.'));
      await loadBusinesses();
      resetForm();
      setNotice(editingId ? 'Negocio actualizado.' : 'Negocio registrado.');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'No se pudo guardar el negocio.');
    } finally {
      setBusy(false);
    }
  };

  const handleEdit = (business: BusinessRecord) => {
    setForm({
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
      ownerName: business.ownerName,
      ownerEmail: business.ownerEmail,
      status: business.status,
    });
    setEditingId(business.id);
    setError('');
    setNotice('');
  };

  const handleDelete = async (business: BusinessRecord) => {
    if (!window.confirm(`¿Eliminar ${business.name}? Esta acción no se puede deshacer.`)) return;
    setBusy(true);
    setError('');
    setNotice('');

    try {
      const response = await fetch(`/api/admin/businesses/${business.id}`, { method: 'DELETE' });
      const body: unknown = await response.json();
      if (!response.ok) throw new Error(getErrorMessage(body, 'No se pudo eliminar el negocio.'));
      setBusinesses((current) => current.filter(({ id }) => id !== business.id));
      if (editingId === business.id) resetForm();
      setNotice('Negocio eliminado.');
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'No se pudo eliminar el negocio.');
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAdminEmail(null);
    setBusinesses([]);
    resetForm();
  };

  const handleCategoryChange = (category: BusinessCategory) => {
    setForm((current) => ({ ...current, category }));
  };

  if (!adminEmail) {
    return (
      <main className="min-h-screen bg-[#f4f6f8] px-4 py-12 text-slate-900">
        <section className="mx-auto w-full max-w-md rounded-lg border border-slate-200 bg-white p-7 shadow-sm">
          <div className="mb-7 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-[#0b3150] text-white"><Building2 size={20} /></span>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Viaja Colombia</p>
              <h1 className="mt-1 text-xl font-bold">Acceso administrativo</h1>
            </div>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <label className="block text-sm font-semibold">
              Correo administrador
              <input
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-sky-700 focus:ring-2 focus:ring-sky-100"
              />
            </label>
            <label className="block text-sm font-semibold">
              Contraseña
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-sky-700 focus:ring-2 focus:ring-sky-100"
              />
            </label>
            {error && <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
            <button disabled={busy} className="w-full rounded-md bg-[#0b3150] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#12466d] disabled:opacity-60">
              {busy ? 'Ingresando…' : 'Ingresar'}
            </button>
          </form>
        </section>
      </main>
    );
  }

  const textField = (label: string, key: keyof BusinessInput, options: { type?: string; required?: boolean; placeholder?: string } = {}) => (
    <label className="block text-sm font-semibold text-slate-700">
      {label}
      <input
        type={options.type || 'text'}
        required={options.required}
        placeholder={options.placeholder}
        value={String(form[key] ?? '')}
        onChange={(event) => updateForm(key, event.target.value as BusinessInput[typeof key])}
        className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-sky-700 focus:ring-2 focus:ring-sky-100"
      />
    </label>
  );

  return (
    <main className="min-h-screen bg-[#f4f6f8] text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">Viaja Colombia</p>
            <h1 className="mt-1 text-xl font-bold">Administración de negocios</h1>
          </div>
          <button onClick={handleLogout} className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-50">
            <LogOut size={16} /> Cerrar sesión
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-6 sm:px-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-bold">Negocios</h2>
              <p className="mt-1 text-xs text-slate-500">{businesses.length} registrados</p>
            </div>
            <button onClick={resetForm} title="Registrar negocio" className="grid h-9 w-9 place-items-center rounded-md bg-[#0b3150] text-white hover:bg-[#12466d]">
              <Plus size={18} />
            </button>
          </div>
          <div className="mt-4 space-y-2">
            {businesses.length === 0 && <p className="rounded-md bg-slate-50 p-3 text-sm text-slate-500">Aún no hay negocios registrados.</p>}
            {businesses.map((business) => (
              <div key={business.id} className={`rounded-md border p-3 ${editingId === business.id ? 'border-sky-700 bg-sky-50' : 'border-slate-200'}`}>
                <button onClick={() => handleEdit(business)} className="block w-full text-left">
                  <span className="block truncate text-sm font-bold">{business.name}</span>
                  <span className="mt-1 block text-xs text-slate-500">{business.city} · {business.category === 'gastronomia' ? 'Gastronomía' : 'Alojamiento'}</span>
                  <span className={`mt-2 inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${business.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                    {business.status === 'published' ? 'Publicado' : 'Borrador'}
                  </span>
                </button>
                <div className="mt-2 flex justify-end gap-1 border-t border-slate-100 pt-2">
                  {business.website && <a href={business.website} target="_blank" rel="noreferrer" aria-label={`Abrir sitio de ${business.name}`} className="grid h-8 w-8 place-items-center rounded-md text-slate-500 hover:bg-slate-100"><ExternalLink size={15} /></a>}
                  <button onClick={() => void handleDelete(business)} disabled={busy} aria-label={`Eliminar ${business.name}`} className="grid h-8 w-8 place-items-center rounded-md text-red-600 hover:bg-red-50 disabled:opacity-50"><Trash2 size={15} /></button>
                </div>
              </div>
            ))}
          </div>
        </aside>

        <section className="rounded-lg border border-slate-200 bg-white p-4 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-semibold text-slate-500">Sesión de {adminEmail}</p>
              <h2 className="mt-1 text-lg font-bold">{editingId ? 'Actualizar negocio' : 'Registrar negocio'}</h2>
            </div>
            {editingId && <button onClick={resetForm} className="text-sm font-semibold text-sky-800 hover:underline">Nuevo registro</button>}
          </div>

          <form onSubmit={handleSave} className="mt-5 space-y-5">
            <fieldset>
              <legend className="mb-2 text-sm font-bold">Tipo de negocio</legend>
              <div className="grid grid-cols-2 gap-2">
                {([
                  ['gastronomia', 'Gastronomía', Utensils],
                  ['alojamiento', 'Alojamiento', Building2],
                ] as const).map(([category, label, Icon]) => (
                  <button key={category} type="button" onClick={() => handleCategoryChange(category)} className={`flex items-center justify-center gap-2 rounded-md border px-3 py-2.5 text-sm font-bold ${form.category === category ? 'border-[#0b3150] bg-[#0b3150] text-white' : 'border-slate-300 hover:bg-slate-50'}`}>
                    <Icon size={16} /> {label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-4 md:grid-cols-2">
              {textField('Nombre del negocio', 'name', { required: true })}
              <label className="block text-sm font-semibold text-slate-700">
                Ciudad
                <span className="relative mt-1.5 block">
                  <select value={form.city} onChange={(event) => updateForm('city', event.target.value)} className="w-full appearance-none rounded-md border border-slate-300 bg-white px-3 py-2.5 pr-9 text-sm font-normal outline-none focus:border-sky-700 focus:ring-2 focus:ring-sky-100">
                    {CIUDADES_COLOMBIA.map(({ id, nombre }) => <option key={id} value={nombre}>{nombre}</option>)}
                  </select>
                  <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />
                </span>
              </label>
              {form.category === 'gastronomia'
                ? textField('Tipo de comida', 'cuisineType', { required: true, placeholder: 'Ej. comida típica, italiana, café' })
                : textField('Tipo de alojamiento', 'accommodationType', { required: true, placeholder: 'Ej. hotel, hostal, finca, glamping' })}
              {textField('Dirección', 'address', { required: true })}
              {textField('Teléfono público', 'phone', { type: 'tel' })}
              {textField('Latitud (opcional)', 'latitude', { type: 'number', placeholder: '4.6097' })}
              {textField('Longitud (opcional)', 'longitude', { type: 'number', placeholder: '-74.0817' })}
              {textField('Sitio web', 'website', { type: 'url', placeholder: 'https://' })}
              {textField('Instagram', 'instagram', { type: 'url', placeholder: 'https://instagram.com/...' })}
              {textField('Facebook', 'facebook', { type: 'url', placeholder: 'https://facebook.com/...' })}
              {textField('Foto principal (URL)', 'imageUrl', { type: 'url', placeholder: 'https://' })}
              {textField('Responsable del negocio', 'ownerName', { required: true })}
              {textField('Correo del responsable', 'ownerEmail', { type: 'email', required: true })}
            </div>

            <label className="block text-sm font-semibold text-slate-700">
              Descripción pública
              <textarea value={form.description} onChange={(event) => updateForm('description', event.target.value)} rows={3} maxLength={1000} className="mt-1.5 w-full resize-y rounded-md border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-sky-700 focus:ring-2 focus:ring-sky-100" />
            </label>

            <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <input type="checkbox" checked={form.status === 'published'} onChange={(event) => updateForm('status', event.target.checked ? 'published' : 'draft')} className="h-4 w-4 accent-[#0b3150]" />
              Mostrar este negocio en el catálogo público
            </label>

            {(error || notice) && <p role={error ? 'alert' : 'status'} className={`rounded-md px-3 py-2 text-sm ${error ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>{error || notice}</p>}

            <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">
              {editingId && <button type="button" onClick={resetForm} className="rounded-md border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50">Cancelar</button>}
              <button disabled={busy} className="inline-flex items-center gap-2 rounded-md bg-[#0b3150] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#12466d] disabled:opacity-60">
                {editingId ? <Save size={16} /> : <Check size={16} />}
                {busy ? 'Guardando…' : editingId ? 'Actualizar negocio' : 'Registrar negocio'}
              </button>
            </div>
          </form>

          <div className="mt-6 flex items-start gap-2 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
            <MapPin size={15} className="mt-0.5 shrink-0" />
            <p>La ficha pública muestra dirección, teléfono, redes y tipo de negocio. Los datos del responsable solo aparecen en este panel privado.</p>
          </div>
        </section>
      </div>
    </main>
  );
}