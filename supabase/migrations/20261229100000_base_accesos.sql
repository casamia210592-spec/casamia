-- Casa Mía · 1/5 · Accesos, catálogos y configuración del negocio
create schema if not exists extensions;
create extension if not exists btree_gist with schema extensions;

-- Esquema interno: la API no lo expone.
create schema if not exists privado;
revoke all on schema privado from public;
grant usage on schema privado to authenticated, service_role;

create function privado.hoy() returns date
language sql stable set search_path = '' as
$$ select (now() at time zone 'America/Bogota')::date $$;

create function privado.dia(p timestamptz) returns date
language sql immutable set search_path = '' as
$$ select (p at time zone 'America/Bogota')::date $$;

-- ───────────── Catálogos ─────────────
create table public.modulos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  codigo text not null unique,
  nombre text not null,
  ruta text not null,
  orden int not null,
  en_barra_movil boolean not null default false,
  solo_admin boolean not null default false
);

create table public.roles (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  codigo text not null unique,
  nombre text not null,
  orden int not null
);

create table public.rol_modulos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  rol text not null references public.roles(codigo) on delete cascade,
  modulo text not null references public.modulos(codigo) on delete cascade,
  unique (rol, modulo)
);

create table public.metodos_pago (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  codigo text not null unique,
  nombre text not null,
  orden int not null,
  es_efectivo boolean not null default false,
  cuenta_ingreso boolean not null default true, -- bono y puntos no son dinero nuevo
  activo boolean not null default true
);

create table public.categorias (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  codigo text not null unique,
  nombre text not null,
  orden int not null,
  es_especialidad boolean not null default true
);

create table public.origenes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null unique,
  orden int not null,
  activo boolean not null default true
);

create table public.tipos_bloqueo (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null unique,
  orden int not null
);

create table public.niveles (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null unique,
  minimo_anual numeric(12,0) not null check (minimo_anual >= 0),
  multiplicador numeric(4,2) not null default 1 check (multiplicador > 0),
  beneficio text not null default '',
  color text not null
);

create table public.plantillas_bono (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null,
  descripcion text not null default '',
  mensaje text not null default '',
  color text not null,
  orden int not null default 0,
  predeterminada boolean not null default false
);

create table public.automatizaciones (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  codigo text not null unique,
  nombre text not null,
  descripcion text not null,
  texto_antes text not null,
  texto_despues text not null,
  valor int not null check (valor >= 0),
  mensaje text not null,
  activa boolean not null default true,
  orden int not null
);

-- Una sola fila con los datos y reglas del negocio
create table public.negocio (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  unico boolean not null default true unique check (unico),
  nombre text not null,
  eslogan text not null default '',
  direccion text not null default '',
  dias_atencion int[] not null default '{1,2,3,4,5,6}',
  abre_min int not null default 480 check (abre_min between 0 and 1439),
  cierra_min int not null default 1140 check (cierra_min between 1 and 1440),
  intervalo_min int not null default 30 check (intervalo_min between 5 and 240),
  dias_agenda_publica int not null default 14 check (dias_agenda_publica between 1 and 90),
  puntos_por_mil int not null default 1 check (puntos_por_mil >= 1),
  meses_vencen_puntos int not null default 12 check (meses_vencen_puntos >= 1),
  descuento_referida_pct int not null default 0 check (descuento_referida_pct between 0 and 100),
  bono_referidora numeric(12,0) not null default 0 check (bono_referidora >= 0),
  base_caja numeric(12,0) not null default 0 check (base_caja >= 0),
  dias_riesgo int not null default 45,
  dias_perdida int not null default 90,
  visitas_nueva int not null default 2,
  total_vip numeric(12,0) not null default 1200000,
  url_resena text,
  check (cierra_min > abre_min),
  check (dias_perdida > dias_riesgo)
);

-- ───────────── Estilistas y usuarios ─────────────
create table public.estilistas (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null check (length(trim(nombre)) > 0),
  celular text,
  dias int[] not null default '{1,2,3,4,5,6}',
  entra_min int not null default 480,
  sale_min int not null default 1020,
  comision_pct int not null default 40 check (comision_pct between 0 and 100),
  activa boolean not null default true,
  check (sale_min > entra_min)
);

create table public.perfiles (
  id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  nombre text not null,
  correo text not null,
  rol text not null references public.roles(codigo),
  estilista_id uuid references public.estilistas(id) on delete set null,
  activo boolean not null default false,
  ultimo_acceso timestamptz
);
create unique index perfiles_estilista_uq on public.perfiles(estilista_id) where estilista_id is not null;

create table public.perfil_modulos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  perfil_id uuid not null references public.perfiles(id) on delete cascade,
  modulo text not null references public.modulos(codigo) on delete cascade,
  unique (perfil_id, modulo)
);

-- ───────────── Funciones de permiso ─────────────
create function privado.activa() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.perfiles where id = auth.uid() and activo) $$;

create function privado.es_admin() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.perfiles where id = auth.uid() and activo and rol = 'admin') $$;

create function privado.es_estilista() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.perfiles where id = auth.uid() and activo and rol = 'estilista') $$;

create function privado.mi_estilista() returns uuid
language sql stable security definer set search_path = '' as
$$ select estilista_id from public.perfiles where id = auth.uid() and activo $$;

create function privado.puede(variadic p_modulos text[]) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.perfiles p
    join public.perfil_modulos m on m.perfil_id = p.id
    where p.id = auth.uid() and p.activo and m.modulo = any (p_modulos))
$$;

-- Igual que puede(), pero nunca para el rol estilista (que solo ve lo suyo)
create function privado.puede_todo(variadic p_modulos text[]) returns boolean
language sql stable security definer set search_path = '' as
$$ select privado.puede(variadic p_modulos) and not privado.es_estilista() $$;

create function privado.exigir(variadic p_modulos text[]) returns void
language plpgsql stable security definer set search_path = '' as $$
begin
  if not privado.puede(variadic p_modulos) then
    raise exception 'No tienes permiso para hacer esto.' using errcode = '42501';
  end if;
end $$;

-- Al crear un usuario en Auth nace su perfil. El primero queda como administradora;
-- los demás solo quedan activos si los crea la función gestionar-usuarios (app_metadata).
create function privado.crear_perfil() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  v_primero boolean;
  v_rol text := new.raw_app_meta_data ->> 'rol';
begin
  perform pg_advisory_xact_lock(hashtext('casamia.primer_usuario'));
  v_primero := not exists (select 1 from public.perfiles);
  insert into public.perfiles (id, nombre, correo, rol, activo)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'nombre'), ''), split_part(new.email, '@', 1)),
    new.email,
    case when v_primero then 'admin' else coalesce(v_rol, 'recepcion') end,
    v_primero or v_rol is not null
  );
  if v_primero or v_rol is not null then
    insert into public.perfil_modulos (perfil_id, modulo)
    select new.id, rm.modulo from public.rol_modulos rm
    where rm.rol = case when v_primero then 'admin' else v_rol end;
  end if;
  return new;
end $$;
create trigger al_crear_usuario after insert on auth.users
for each row execute function privado.crear_perfil();

create function privado.sincronizar_correo() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  update public.perfiles set correo = new.email where id = new.id;
  return new;
end $$;
create trigger al_cambiar_correo after update of email on auth.users
for each row when (old.email is distinct from new.email) execute function privado.sincronizar_correo();

-- ───────────── RLS ─────────────
do $$
declare t text;
begin
  foreach t in array array['modulos','roles','rol_modulos','metodos_pago','categorias','origenes',
    'tipos_bloqueo','niveles','plantillas_bono','automatizaciones','negocio','estilistas','perfiles','perfil_modulos']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
  end loop;
  -- Catálogos: los lee cualquier usuaria activa
  foreach t in array array['modulos','roles','rol_modulos','metodos_pago','categorias','origenes',
    'tipos_bloqueo','niveles','plantillas_bono','automatizaciones','negocio','estilistas']
  loop
    execute format('create policy "leer" on public.%I for select to authenticated using ((select privado.activa()))', t);
  end loop;
end $$;

grant update on public.negocio, public.automatizaciones to authenticated;
create policy "editar" on public.negocio for update to authenticated
  using ((select privado.es_admin())) with check ((select privado.es_admin()));
create policy "editar" on public.automatizaciones for update to authenticated
  using ((select privado.puede('auto'))) with check ((select privado.puede('auto')));

-- Los usuarios se modifican solo con guardar_usuario() y cambiar_estado_usuario()
create policy "leer" on public.perfiles for select to authenticated
  using (id = (select auth.uid()) or (select privado.es_admin()));
create policy "leer" on public.perfil_modulos for select to authenticated
  using (perfil_id = (select auth.uid()) or (select privado.es_admin()));
