## Viaja Colombia

Aplicación web para explorar destinos y servicios turísticos en Colombia.

### Configuración local

1. Instala las dependencias con `npm install`.
2. Copia `.env.example` a `.env.local` y configura `MONGODB_URI` para una base de datos de desarrollo.
3. Genera un secreto de sesión con `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` y guárdalo como `AUTH_SESSION_SECRET` en `.env.local`. No compartas ni subas ese archivo.
4. Configura `ADMIN_EMAIL` y una `ADMIN_PASSWORD` privada de al menos 16 caracteres en `.env.local`. No uses prefijos `NEXT_PUBLIC_` para credenciales.
5. Inicia la aplicación con `npm run dev` y abre [http://localhost:3000/admin](http://localhost:3000/admin) para gestionar alojamientos y negocios gastronómicos.

El panel administrativo no tiene registro público: las fichas de negocios se administran desde esa cuenta. Los datos del responsable se guardan solo para administración; el catálogo público muestra únicamente negocios publicados y sus datos comerciales.

La base usada por defecto es `Viajando_por_Colombia`; puedes cambiarla con `MONGODB_DATABASE`. Usa una base separada para pruebas.
El script de usuarios de ejemplo no borra la colección; para ejecutarlo hay que definir `SEED_DEFAULT_PASSWORD` y pasar `--confirm-seed`.
Si hay contraseñas heredadas en texto plano, haz primero un respaldo de MongoDB y luego ejecuta `npm run migrate:users -- --confirm-migration`. No ejecutes migraciones o cargas contra una base de producción sin revisar el respaldo y `MONGODB_DATABASE`.

### Validaciones

- `npm run lint`: ejecuta ESLint.
- `npx tsc --noEmit`: valida TypeScript.
- `npm test`: ejecuta las pruebas unitarias.

El endpoint de recuperación de contraseña permanece deshabilitado hasta conectar un proveedor de correo y una verificación OTP segura.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
