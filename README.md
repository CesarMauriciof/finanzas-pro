# FinanzasPro

PWA de finanzas personales diseñada para registro rápido y análisis avanzado.

## Tecnologías
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Supabase (Auth + DB)
- Recharts
- Lucide React

## Configuración inicial

1. **Base de Datos (Supabase):**
   - Crea un nuevo proyecto en [Supabase](https://supabase.com/).
   - En el SQL Editor, ejecuta el contenido de `supabase/schema.sql`.
   - *Nota:* Para el seed, reemplaza `'00000000-0000-0000-0000-000000000000'` por el `id` de tu usuario tras registrarte en la sección de autenticación.

2. **Entorno:**
   - Copia `.env.example` a `.env.local`.
   - Rellena `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` desde tu dashboard de Supabase (Settings -> API).

3. **Instalación:**
   ```bash
   npm install
   ```

4. **Desarrollo:**
   ```bash
   npm run dev
   ```
