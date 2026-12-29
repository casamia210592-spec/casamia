-- Casa Mía · 4/5 · Lo único que puede usar alguien sin iniciar sesión, y permisos de ejecución

create function public.publico_negocio() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('nombre', nombre, 'eslogan', eslogan, 'direccion', direccion, 'dias_atencion', dias_atencion,
    'abre_min', abre_min, 'cierra_min', cierra_min, 'dias_agenda_publica', dias_agenda_publica, 'hoy', privado.hoy(),
    'descuento_referida_pct', descuento_referida_pct) from public.negocio
$$;

create function public.publico_servicios() returns table (id uuid, nombre text, duracion_min int, precio numeric)
language sql stable security definer set search_path = '' as $$
  select s.id, s.nombre, s.duracion_min, s.precio from public.servicios s join public.categorias c on c.codigo = s.categoria
  where s.activo and s.en_agenda_publica and exists (select 1 from public.estilista_servicios es
    join public.estilistas e on e.id = es.estilista_id and e.activa where es.servicio_id = s.id)
  order by c.orden, s.precio
$$;

create function public.publico_estilistas(p_servicio uuid) returns table (id uuid, nombre text, especialidad text)
language sql stable security definer set search_path = '' as $$
  select e.id, e.nombre, (select string_agg(x.nombre, ' · ') from (
      select distinct c.nombre, c.orden from public.estilista_servicios es2 join public.servicios s on s.id = es2.servicio_id and s.activo
      join public.categorias c on c.codigo = s.categoria and c.es_especialidad where es2.estilista_id = e.id order by c.orden) x)
  from public.estilistas e join public.estilista_servicios es on es.estilista_id = e.id and es.servicio_id = p_servicio
  where e.activa order by e.nombre
$$;

create function public.publico_horas(p_servicio uuid, p_fecha date, p_estilista uuid default null) returns table (inicio timestamptz)
language sql stable security definer set search_path = '' as $$
  select distinct h.inicio from privado.horas_libres(p_servicio, p_fecha, p_estilista) h, public.negocio n
  where p_fecha between privado.hoy() and privado.hoy() + n.dias_agenda_publica
    and exists (select 1 from public.servicios where id = p_servicio and en_agenda_publica) order by 1
$$;

create function public.publico_codigo_valido(p_codigo text) returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.clientas where codigo_referido = upper(trim(p_codigo))) $$;

create function public.publico_agendar(p_servicio uuid, p_inicio timestamptz, p_nombre text, p_celular text, p_acepta boolean,
  p_estilista uuid default null, p_codigo text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_n public.negocio; v_cel text := regexp_replace(coalesce(p_celular, ''), '\D', '', 'g'); v_cl public.clientas;
  v_ref uuid; v_est uuid; v_desc int := 0; v_dia date := privado.dia(p_inicio);
begin
  select * into v_n from public.negocio;
  if p_acepta is not true then raise exception 'Necesitamos tu autorización para tratar tus datos.'; end if;
  if length(trim(coalesce(p_nombre, ''))) not between 2 and 120 then raise exception 'Escribe tu nombre.'; end if;
  if length(v_cel) = 12 and v_cel like '57%' then v_cel := substr(v_cel, 3); end if;
  if v_cel !~ '^3\d{9}$' then raise exception 'Escribe un celular válido de 10 dígitos.'; end if;
  if v_dia not between privado.hoy() and privado.hoy() + v_n.dias_agenda_publica
     or not exists (select 1 from public.servicios where id = p_servicio and en_agenda_publica) then
    raise exception 'Esa fecha no está disponible.';
  end if;
  -- Asigna a quien tenga ese turno libre; si hay varias, a la que menos citas tenga ese día
  select h.estilista_id into v_est from privado.horas_libres(p_servicio, v_dia, p_estilista) h where h.inicio = p_inicio
  order by (select count(*) from public.citas c where c.estilista_id = h.estilista_id and privado.dia(c.inicio) = v_dia
    and c.estado <> 'cancelada'), random() limit 1;
  if v_est is null then raise exception 'Ese horario se acaba de ocupar. Elige otra hora.'; end if;

  perform pg_advisory_xact_lock(hashtext('casamia.cel.' || v_cel));
  select * into v_cl from public.clientas where celular = v_cel;
  if coalesce(trim(p_codigo), '') <> '' then
    select id into v_ref from public.clientas where codigo_referido = upper(trim(p_codigo)) and celular <> v_cel;
  end if;
  if v_cl.id is null then
    insert into public.clientas (nombre, celular, referida_por) values (p_nombre, v_cel, v_ref) returning * into v_cl;
    if v_ref is not null then v_desc := v_n.descuento_referida_pct; end if;
  elsif (select count(*) from public.citas where clienta_id = v_cl.id and estado = 'confirmada' and inicio > now()) >= 3 then
    raise exception 'Ya tienes varias citas pendientes. Escríbenos para agendar otra.';
  end if;
  perform privado.crear_cita(v_cl.id, p_servicio, v_est, p_inicio, 'link', v_desc);
  return jsonb_build_object('estilista', (select split_part(nombre, ' ', 1) from public.estilistas where id = v_est), 'descuento_pct', v_desc);
end $$;

create function public.publico_encuesta(p_token uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('nombre', split_part(c.nombre, ' ', 1), 'respondida', e.respondida_en is not null)
  from public.encuestas e join public.clientas c on c.id = e.clienta_id where e.token = p_token
$$;

create function public.publico_responder_encuesta(p_token uuid, p_calificacion int, p_comentario text default null) returns text
language plpgsql security definer set search_path = '' as $$
begin
  if p_calificacion not between 1 and 5 then raise exception 'Elige de 1 a 5.'; end if;
  update public.encuestas set calificacion = p_calificacion, comentario = left(nullif(trim(p_comentario), ''), 500), respondida_en = now()
  where token = p_token and respondida_en is null;
  if not found then raise exception 'Esta encuesta ya fue respondida.'; end if;
  return (select case when p_calificacion = 5 then url_resena end from public.negocio);
end $$;

-- ───────────── Permisos de ejecución: cerrado por defecto ─────────────
revoke execute on all functions in schema public from public, anon, authenticated;
do $$
declare f record;
begin
  for f in select p.oid::regprocedure as firma, p.proname from pg_proc p
    where p.pronamespace = 'public'::regnamespace and p.prokind = 'f'
      and not exists (select 1 from pg_depend d where d.objid = p.oid and d.deptype = 'e')
  loop
    if f.proname like 'publico\_%' then execute format('grant execute on function %s to anon, authenticated', f.firma);
    else execute format('grant execute on function %s to authenticated', f.firma); end if;
    execute format('grant execute on function %s to service_role', f.firma);
  end loop;
end $$;

-- Tareas de cada mañana (7:00 a. m. en Bogotá) si el proyecto tiene pg_cron
do $$
begin
  if exists (select 1 from pg_available_extensions where name = 'pg_cron') then
    create extension if not exists pg_cron;
    perform cron.schedule('casamia-tareas-diarias', '0 12 * * *', 'select privado.tareas_diarias()');
  end if;
end $$;
