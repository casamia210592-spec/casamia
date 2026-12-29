-- Casa Mía · 2/5 · Tablas de la operación y sus políticas

create table public.servicios (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null check (length(trim(nombre)) > 0),
  categoria text not null references public.categorias(codigo),
  duracion_min int not null check (duracion_min between 5 and 720),
  precio numeric(12,0) not null check (precio >= 0),
  puntos int check (puntos >= 0), -- vacío: se calcula con la regla del negocio
  dias_retoque int check (dias_retoque > 0),
  en_agenda_publica boolean not null default true,
  activo boolean not null default true
);

create table public.estilista_servicios (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  estilista_id uuid not null references public.estilistas(id) on delete cascade,
  servicio_id uuid not null references public.servicios(id) on delete cascade,
  unique (estilista_id, servicio_id)
);
create index on public.estilista_servicios(servicio_id);

create table public.clientas (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null check (length(trim(nombre)) between 1 and 120),
  celular text not null check (celular ~ '^\d{10,15}$'),
  correo text,
  cumple_dia int check (cumple_dia between 1 and 31),
  cumple_mes int check (cumple_mes between 1 and 12),
  cafe text, musica text, hobbies text, alergias text,
  origen text references public.origenes(nombre) on update cascade,
  codigo_referido text not null unique,
  referida_por uuid references public.clientas(id) on delete set null,
  acepta_datos_en timestamptz not null default now(),
  ultima_nota text
);
create unique index clientas_celular_uq on public.clientas(celular);
create index on public.clientas(referida_por);

create table public.citas (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  clienta_id uuid not null references public.clientas(id) on delete restrict,
  servicio_id uuid not null references public.servicios(id) on delete restrict,
  estilista_id uuid not null references public.estilistas(id) on delete restrict,
  inicio timestamptz not null,
  fin timestamptz not null,
  estado text not null default 'confirmada'
    check (estado in ('confirmada','en_atencion','atendida','no_asistio','cancelada')),
  origen text not null default 'interna' check (origen in ('interna','link')),
  descuento_pct int not null default 0 check (descuento_pct between 0 and 100),
  check (fin > inicio),
  constraint citas_sin_cruce exclude using gist
    (estilista_id with =, tstzrange(inicio, fin) with &&) where (estado in ('confirmada','en_atencion'))
);
create index on public.citas(inicio);
create index on public.citas(estilista_id, inicio);
create index on public.citas(clienta_id);
create index on public.citas(servicio_id);

create table public.bloqueos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  estilista_id uuid not null references public.estilistas(id) on delete cascade,
  tipo text not null references public.tipos_bloqueo(nombre) on update cascade,
  inicio timestamptz not null,
  fin timestamptz not null,
  check (fin > inicio)
);
create index on public.bloqueos(estilista_id, inicio);

create table public.proveedores (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null check (length(trim(nombre)) > 0),
  nit text, contacto text, celular text, productos text,
  activo boolean not null default true
);

create table public.compras (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  proveedor_id uuid not null references public.proveedores(id) on delete restrict,
  factura text not null,
  fecha date not null default (now() at time zone 'America/Bogota')::date,
  valor numeric(12,0) not null check (valor > 0),
  vence date,
  pagada_en timestamptz,
  metodo_pago text references public.metodos_pago(codigo),
  unique (proveedor_id, factura)
);

create table public.productos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null check (length(trim(nombre)) > 0),
  unidad text not null default 'unidades',
  para_venta boolean not null default false,
  precio numeric(12,0) check (precio >= 0),
  stock numeric(12,2) not null default 0 check (stock >= 0),
  stock_minimo numeric(12,2) not null default 0 check (stock_minimo >= 0),
  proveedor_id uuid references public.proveedores(id) on delete set null,
  activo boolean not null default true,
  check (not para_venta or precio is not null)
);
create index on public.productos(proveedor_id);

create table public.movimientos_stock (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  producto_id uuid not null references public.productos(id) on delete cascade,
  cantidad numeric(12,2) not null check (cantidad <> 0),
  motivo text not null,
  usuario_id uuid references auth.users(id) on delete set null
);
create index on public.movimientos_stock(producto_id);

create table public.paquetes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null check (length(trim(nombre)) > 0),
  tipo text not null check (tipo in ('paquete','membresia')),
  descripcion text not null default '',
  precio numeric(12,0) not null check (precio >= 0),
  valor_normal numeric(12,0) check (valor_normal >= 0),
  vigencia_dias int not null default 30 check (vigencia_dias > 0),
  activo boolean not null default true
);

create table public.bonos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  codigo text not null unique,
  tipo text not null check (tipo in ('valor','servicio')),
  valor numeric(12,0) not null check (valor > 0),
  servicio_id uuid references public.servicios(id) on delete restrict,
  compra text not null,
  para text not null,
  clienta_id uuid references public.clientas(id) on delete set null,
  mensaje text not null default '',
  color text not null,
  vence date not null,
  origen text not null default 'venta' check (origen in ('venta','referido')),
  redimido_en timestamptz,
  check ((tipo = 'servicio') = (servicio_id is not null))
);
create index on public.bonos(clienta_id);

create table public.ventas (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  tipo text not null check (tipo in ('atencion','productos','paquete','bono')),
  clienta_id uuid references public.clientas(id) on delete set null,
  estilista_id uuid references public.estilistas(id) on delete restrict,
  cita_id uuid unique references public.citas(id) on delete set null,
  subtotal numeric(12,0) not null check (subtotal >= 0),
  descuento numeric(12,0) not null default 0 check (descuento >= 0),
  total numeric(12,0) not null check (total >= 0),
  metodo_pago text not null references public.metodos_pago(codigo),
  es_ingreso boolean not null, -- copia de metodos_pago.cuenta_ingreso al momento de cobrar
  nota text,
  puntos int not null default 0,
  usuario_id uuid references auth.users(id) on delete set null
);
create index on public.ventas(created_at);
create index on public.ventas(clienta_id, created_at);
create index on public.ventas(estilista_id, created_at);

create table public.venta_items (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  venta_id uuid not null references public.ventas(id) on delete cascade,
  servicio_id uuid references public.servicios(id) on delete restrict,
  producto_id uuid references public.productos(id) on delete restrict,
  paquete_id uuid references public.paquetes(id) on delete restrict,
  bono_id uuid references public.bonos(id) on delete restrict,
  descripcion text not null,
  categoria text references public.categorias(codigo),
  cantidad int not null default 1 check (cantidad > 0),
  total numeric(12,0) not null check (total >= 0),
  comision_pct int not null default 0,
  check (num_nonnulls(servicio_id, producto_id, paquete_id, bono_id) = 1)
);
create index on public.venta_items(venta_id);
create index on public.venta_items(servicio_id);
create index on public.venta_items(producto_id);

create table public.paquetes_vendidos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  paquete_id uuid not null references public.paquetes(id) on delete restrict,
  clienta_id uuid not null references public.clientas(id) on delete restrict,
  venta_id uuid not null references public.ventas(id) on delete cascade,
  vence date not null
);
create index on public.paquetes_vendidos(clienta_id);
create index on public.paquetes_vendidos(paquete_id);

create table public.cajas (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  base numeric(12,0) not null check (base >= 0),
  abierta_por text not null,
  cerrada_en timestamptz,
  cerrada_por text,
  esperado numeric(12,0),
  contado numeric(12,0) check (contado >= 0),
  diferencia numeric(12,0) generated always as (contado - esperado) stored
);
create unique index cajas_una_abierta on public.cajas((true)) where cerrada_en is null;

create table public.caja_movimientos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  caja_id uuid not null references public.cajas(id) on delete restrict,
  tipo text not null check (tipo in ('ingreso','egreso')),
  concepto text not null check (length(trim(concepto)) > 0),
  metodo_pago text not null references public.metodos_pago(codigo),
  valor numeric(12,0) not null check (valor >= 0),
  venta_id uuid references public.ventas(id) on delete set null
);
create index on public.caja_movimientos(caja_id);

create table public.canjes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null check (length(trim(nombre)) > 0),
  puntos int not null check (puntos > 0),
  servicio_id uuid references public.servicios(id) on delete set null,
  activo boolean not null default true
);

create table public.movimientos_puntos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  clienta_id uuid not null references public.clientas(id) on delete cascade,
  tipo text not null check (tipo in ('ganados','canjeados','vencidos')),
  puntos int not null,
  detalle text not null,
  venta_id uuid references public.ventas(id) on delete set null,
  check ((tipo = 'ganados') = (puntos > 0) and puntos <> 0)
);
create index on public.movimientos_puntos(clienta_id, created_at);

create table public.mensajes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  clienta_id uuid not null references public.clientas(id) on delete cascade,
  cita_id uuid references public.citas(id) on delete cascade,
  tipo text not null references public.automatizaciones(codigo),
  texto text not null,
  ruta text, -- a dónde apunta {enlace}, ej. /agendar
  programado_para timestamptz not null default now(),
  enviado_en timestamptz,
  estado text not null default 'programado' check (estado in ('programado','enviado','leido','fallido'))
);
create index on public.mensajes(estado, programado_para);
create index on public.mensajes(clienta_id, tipo);
create index on public.mensajes(cita_id);

create table public.encuestas (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  venta_id uuid not null unique references public.ventas(id) on delete cascade,
  clienta_id uuid not null references public.clientas(id) on delete cascade,
  token uuid not null unique default gen_random_uuid(),
  calificacion int check (calificacion between 1 and 5),
  comentario text,
  respondida_en timestamptz
);
create index on public.encuestas(clienta_id);

-- ───────────── Disparadores ─────────────
create function privado.preparar_clienta() returns trigger
language plpgsql security definer set search_path = '' as $$
declare v_base text; v_codigo text; v_n int := 0;
begin
  new.nombre := trim(new.nombre);
  new.celular := regexp_replace(coalesce(new.celular, ''), '\D', '', 'g');
  if length(new.celular) = 12 and new.celular like '57%' then new.celular := substr(new.celular, 3); end if;
  if tg_op = 'UPDATE' then
    new.codigo_referido := old.codigo_referido;
    return new;
  end if;
  v_base := rpad(substr(regexp_replace(
    translate(upper(new.nombre), 'ÁÉÍÓÚÜÑ', 'AEIOUUN'), '[^A-Z]', '', 'g'), 1, 4), 4, 'X');
  loop
    v_n := v_n + 1;
    v_codigo := v_base || lpad(floor(random() * (case when v_n < 20 then 100 else 10000 end))::int::text,
                               case when v_n < 20 then 2 else 4 end, '0');
    exit when not exists (select 1 from public.clientas where codigo_referido = v_codigo);
  end loop;
  new.codigo_referido := v_codigo;
  return new;
end $$;
alter table public.clientas alter column codigo_referido set default '';
create trigger preparar before insert or update on public.clientas
for each row execute function privado.preparar_clienta();

create function privado.validar_cita() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.estado in ('confirmada','en_atencion') and exists (
    select 1 from public.bloqueos b where b.estilista_id = new.estilista_id
      and tstzrange(b.inicio, b.fin) && tstzrange(new.inicio, new.fin)) then
    raise exception 'La estilista tiene ese horario bloqueado.' using errcode = 'P0001';
  end if;
  return new;
end $$;
create trigger validar before insert or update of inicio, fin, estilista_id on public.citas
for each row execute function privado.validar_cita();

create function privado.validar_bloqueo() returns trigger
language plpgsql security definer set search_path = '' as $$
declare v_n int;
begin
  select count(*) into v_n from public.citas c where c.estilista_id = new.estilista_id
    and c.estado in ('confirmada','en_atencion') and tstzrange(c.inicio, c.fin) && tstzrange(new.inicio, new.fin);
  if v_n > 0 then
    raise exception 'Hay % cita(s) en ese horario. Muévelas o cancélalas antes de bloquear.', v_n using errcode = 'P0001';
  end if;
  return new;
end $$;
create trigger validar before insert or update on public.bloqueos
for each row execute function privado.validar_bloqueo();

-- ───────────── RLS ─────────────
do $$
declare t text;
begin
  foreach t in array array['servicios','estilista_servicios','clientas','citas','bloqueos','proveedores','compras',
    'productos','movimientos_stock','paquetes','bonos','ventas','venta_items','paquetes_vendidos','cajas',
    'caja_movimientos','canjes','movimientos_puntos','mensajes','encuestas']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
  end loop;
end $$;

-- La estilista solo ve a las clientas que tiene (o tuvo) en su agenda
create function privado.atiende_a(p_clienta uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.citas
    where clienta_id = p_clienta and estilista_id = privado.mi_estilista())
$$;

create policy "leer" on public.servicios for select to authenticated using ((select privado.activa()));
create policy "leer" on public.estilista_servicios for select to authenticated using ((select privado.activa()));
create policy "leer" on public.paquetes for select to authenticated using ((select privado.activa()));
create policy "leer" on public.canjes for select to authenticated using ((select privado.activa()));

create policy "leer" on public.clientas for select to authenticated using (
  (select privado.puede_todo('inicio','agenda','clientas','puntos','bonos','auto','caja','ventas','reportes'))
  or ((select privado.es_estilista()) and privado.atiende_a(id)));
create policy "leer" on public.citas for select to authenticated using (
  (select privado.puede_todo('inicio','agenda','clientas','estilistas','reportes'))
  or estilista_id = (select privado.mi_estilista()));
create policy "leer" on public.bloqueos for select to authenticated using (
  (select privado.puede_todo('agenda','estilistas')) or estilista_id = (select privado.mi_estilista()));
create policy "leer" on public.ventas for select to authenticated using (
  (select privado.puede_todo('inicio','clientas','caja','ventas','estilistas','reportes'))
  or estilista_id = (select privado.mi_estilista()));
create policy "leer" on public.venta_items for select to authenticated using (
  exists (select 1 from public.ventas v where v.id = venta_id));
create policy "leer" on public.proveedores for select to authenticated using ((select privado.puede('prov')));
create policy "leer" on public.compras for select to authenticated using ((select privado.puede('prov')));
create policy "leer" on public.productos for select to authenticated using ((select privado.puede('prov','ventas')));
create policy "leer" on public.movimientos_stock for select to authenticated using ((select privado.puede('prov')));
create policy "leer" on public.bonos for select to authenticated using ((select privado.puede_todo('bonos','caja','clientas','reportes')));
create policy "leer" on public.paquetes_vendidos for select to authenticated using ((select privado.puede_todo('ventas','clientas')));
create policy "leer" on public.cajas for select to authenticated using ((select privado.puede('caja')));
create policy "leer" on public.caja_movimientos for select to authenticated using ((select privado.puede('caja')));
create policy "leer" on public.movimientos_puntos for select to authenticated using ((select privado.puede_todo('puntos','clientas')));
create policy "leer" on public.mensajes for select to authenticated using (
  (select privado.puede_todo('inicio','agenda','auto','clientas'))
  or ((select privado.es_estilista()) and cita_id in (select id from public.citas)));
create policy "leer" on public.encuestas for select to authenticated using ((select privado.puede('auto')));

-- Escritura directa solo donde basta con la política; lo que mueve dinero, puntos,
-- stock o agenda pasa por funciones (siguiente migración).
grant insert, update on public.servicios, public.canjes, public.paquetes, public.proveedores, public.clientas to authenticated;
grant insert on public.compras to authenticated;
grant insert (nombre, unidad, para_venta, precio, stock, stock_minimo, proveedor_id, activo) on public.productos to authenticated;
grant update (nombre, unidad, para_venta, precio, stock_minimo, proveedor_id, activo) on public.productos to authenticated;
grant insert, delete on public.bloqueos to authenticated;

create policy "crear" on public.servicios for insert to authenticated with check ((select privado.puede('servicios')));
create policy "editar" on public.servicios for update to authenticated using ((select privado.puede('servicios'))) with check ((select privado.puede('servicios')));
create policy "crear" on public.canjes for insert to authenticated with check ((select privado.puede('puntos')));
create policy "editar" on public.canjes for update to authenticated using ((select privado.puede('puntos'))) with check ((select privado.puede('puntos')));
create policy "crear" on public.paquetes for insert to authenticated with check ((select privado.puede('ventas')));
create policy "editar" on public.paquetes for update to authenticated using ((select privado.puede('ventas'))) with check ((select privado.puede('ventas')));
create policy "crear" on public.proveedores for insert to authenticated with check ((select privado.puede('prov')));
create policy "editar" on public.proveedores for update to authenticated using ((select privado.puede('prov'))) with check ((select privado.puede('prov')));
create policy "crear" on public.productos for insert to authenticated with check ((select privado.puede('prov')));
create policy "editar" on public.productos for update to authenticated using ((select privado.puede('prov'))) with check ((select privado.puede('prov')));
create policy "crear" on public.compras for insert to authenticated with check ((select privado.puede('prov')) and pagada_en is null);
create policy "crear" on public.clientas for insert to authenticated with check ((select privado.puede_todo('clientas','agenda')));
create policy "editar" on public.clientas for update to authenticated using ((select privado.puede_todo('clientas'))) with check ((select privado.puede_todo('clientas')));
create policy "crear" on public.bloqueos for insert to authenticated with check ((select privado.puede_todo('agenda')));
create policy "borrar" on public.bloqueos for delete to authenticated using ((select privado.puede_todo('agenda')));
