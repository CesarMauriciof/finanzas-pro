-- 1. Tablas y Esquemas
-- Habilitar extensión (si es necesario)
create extension if not exists "uuid-ossp";

-- Tabla: Categorias
create table if not exists categorias (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  nombre text not null,
  icono text not null, -- Nombre del icono de lucide-react
  color text not null, -- Color en hex
  naturaleza_default text not null check (naturaleza_default in ('ingreso', 'gasto_consumo', 'inversion_activo', 'prestamo_otorgado', 'prestamo_recuperado')),
  created_at timestamptz default now()
);

-- Tabla: Transacciones
create table if not exists transacciones (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  fecha date not null,
  descripcion text not null,
  monto numeric(12,2) not null check (monto > 0),
  naturaleza text not null check (naturaleza in ('ingreso', 'gasto_consumo', 'inversion_activo', 'prestamo_otorgado', 'prestamo_recuperado')),
  categoria_id uuid references categorias(id) on delete set null,
  persona_vinculada text,
  created_at timestamptz default now()
);

-- RLS (Row Level Security)
alter table categorias enable row level security;
alter table transacciones enable row level security;

create policy "Usuarios solo ven sus categorias" on categorias for all using (auth.uid() = user_id);
create policy "Usuarios solo ven sus transacciones" on transacciones for all using (auth.uid() = user_id);

-- Seed Inicial
-- Nota: Esto debe ejecutarse después de crear usuarios en Auth.
-- Para desarrollo, puedes cambiar user_id por el ID de tu usuario creado en Supabase.
insert into categorias (user_id, nombre, icono, color, naturaleza_default) values
  ('00000000-0000-0000-0000-000000000000', 'Alimentación', 'Utensils', '#ef4444', 'gasto_consumo'),
  ('00000000-0000-0000-0000-000000000000', 'Moto y Transporte', 'Bike', '#3b82f6', 'gasto_consumo'),
  ('00000000-0000-0000-0000-000000000000', 'Universidad', 'GraduationCap', '#8b5cf6', 'gasto_consumo'),
  ('00000000-0000-0000-0000-000000000000', 'Tecnología y Compras', 'Smartphone', '#f59e0b', 'gasto_consumo'),
  ('00000000-0000-0000-0000-000000000000', 'Conectividad', 'Wifi', '#10b981', 'gasto_consumo'),
  ('00000000-0000-0000-0000-000000000000', 'Trabajo y Beca', 'Briefcase', '#84cc16', 'ingreso'),
  ('00000000-0000-0000-0000-000000000000', 'Inversiones Productivas', 'TrendingUp', '#6366f1', 'inversion_activo'),
  ('00000000-0000-0000-0000-000000000000', 'Préstamos', 'HandCoins', '#f97316', 'prestamo_otorgado'),
  ('00000000-0000-0000-0000-000000000000', 'Hogar y Otros', 'Home', '#64748b', 'gasto_consumo');
