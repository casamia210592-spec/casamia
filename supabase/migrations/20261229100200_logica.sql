-- Casa Mía · 3/5 · Vistas y funciones de negocio

-- ───────────── Resumen por clienta ─────────────
create function privado.dias_para_cumple(p_dia int, p_mes int) returns int
language plpgsql stable set search_path = '' as $$
declare v_hoy date := privado.hoy(); v_f date; v_anio int := extract(year from v_hoy);
begin
  if p_dia is null or p_mes is null then return null; end if;
  for i in 0..1 loop
    v_f := make_date(v_anio + i, p_mes, 1);
    v_f := v_f + least(p_dia, extract(day from (v_f + interval '1 month - 1 day'))::int) - 1;
    if v_f >= v_hoy then return v_f - v_hoy; end if;
  end loop;
  return null;
end $$;

create view privado.clienta_stats as
select c.id as clienta_id,
  coalesce(v.visitas, 0)::int as visitas,
  coalesce(v.total, 0)::numeric as total,
  coalesce(v.total_anual, 0)::numeric as total_anual,
  v.ultima_visita,
  case when v.visitas > 1 then round((v.ultima_visita - v.primera_visita)::numeric / (v.visitas - 1))::int end as frecuencia_dias,
  coalesce(p.puntos, 0)::int as puntos,
  s.servicio_id as servicio_favorito_id,
  e.estilista_id as estilista_favorita_id,
  coalesce(e.n, 0)::int as visitas_con_favorita,
  coalesce(r.n, 0)::int as referidas
from public.clientas c
left join lateral (
  select count(*) filter (where tipo = 'atencion') as visitas,
    sum(total) filter (where es_ingreso) as total,
    sum(total) filter (where es_ingreso and extract(year from privado.dia(created_at)) = extract(year from privado.hoy())) as total_anual,
    max(privado.dia(created_at)) filter (where tipo = 'atencion') as ultima_visita,
    min(privado.dia(created_at)) filter (where tipo = 'atencion') as primera_visita
  from public.ventas where clienta_id = c.id) v on true
left join lateral (select sum(puntos) as puntos from public.movimientos_puntos where clienta_id = c.id) p on true
left join lateral (
  select i.servicio_id from public.ventas x join public.venta_items i on i.venta_id = x.id
  where x.clienta_id = c.id and i.servicio_id is not null
  group by 1 order by count(*) desc, max(x.created_at) desc limit 1) s on true
left join lateral (
  select estilista_id, count(*) as n from public.ventas
  where clienta_id = c.id and tipo = 'atencion'
  group by 1 order by 2 desc, max(created_at) desc limit 1) e on true
left join lateral (select count(*) as n from public.clientas where referida_por = c.id) r on true;
grant select on privado.clienta_stats to authenticated;

create view public.clientas_resumen with (security_invoker = true) as
select c.*, privado.dias_para_cumple(c.cumple_dia, c.cumple_mes) as cumple_en_dias,
  s.visitas, s.total, s.total_anual, s.ultima_visita,
  (privado.hoy() - s.ultima_visita) as dias_sin_venir,
  s.frecuencia_dias, s.puntos, s.servicio_favorito_id, s.estilista_favorita_id, s.visitas_con_favorita, s.referidas,
  case
    when privado.hoy() - s.ultima_visita > n.dias_perdida then 'perdida'
    when privado.hoy() - s.ultima_visita > n.dias_riesgo then 'riesgo'
    when s.visitas <= n.visitas_nueva then 'nueva'
    when s.total >= n.total_vip then 'vip'
    else 'frecuente' end as etiqueta,
  (select nombre from public.niveles where minimo_anual <= s.total_anual order by minimo_anual desc limit 1) as nivel
from public.clientas c
join privado.clienta_stats s on s.clienta_id = c.id
cross join public.negocio n;
revoke all on public.clientas_resumen from anon, authenticated;
grant select on public.clientas_resumen to authenticated;

create view public.bonos_detalle with (security_invoker = true) as
select b.*, case when b.redimido_en is not null then 'redimido'
    when b.vence < privado.hoy() then 'vencido' else 'vendido' end as estado,
  s.nombre as servicio
from public.bonos b left join public.servicios s on s.id = b.servicio_id;
revoke all on public.bonos_detalle from anon, authenticated;
grant select on public.bonos_detalle to authenticated;

create function public.clientas_conteos() returns jsonb
language sql stable set search_path = '' as $$
  select jsonb_build_object('todas', count(*),
    'nueva', count(*) filter (where etiqueta = 'nueva'), 'frecuente', count(*) filter (where etiqueta = 'frecuente'),
    'vip', count(*) filter (where etiqueta = 'vip'), 'riesgo', count(*) filter (where etiqueta = 'riesgo'),
    'perdida', count(*) filter (where etiqueta = 'perdida'), 'cumple', count(*) filter (where cumple_en_dias < 7),
    'niveles', coalesce((select jsonb_object_agg(nivel, n) from
      (select nivel, count(*) as n from public.clientas_resumen where nivel is not null group by 1) t), '{}'::jsonb))
  from public.clientas_resumen
$$;

-- ───────────── Piezas internas ─────────────
create function privado.caja_abierta() returns uuid
language plpgsql stable security definer set search_path = '' as $$
declare v_id uuid;
begin
  select id into v_id from public.cajas where cerrada_en is null;
  if v_id is null then raise exception 'La caja está cerrada. Ábrela antes de cobrar.' using errcode = 'P0001'; end if;
  return v_id;
end $$;

create function privado.mi_nombre() returns text
language sql stable security definer set search_path = '' as
$$ select nombre from public.perfiles where id = auth.uid() $$;

create function privado.puntos_de(p_clienta uuid, p_base numeric) returns int
language sql stable security definer set search_path = '' as $$
  select floor(p_base * coalesce((select nv.multiplicador from public.niveles nv
    join privado.clienta_stats s on s.clienta_id = p_clienta
    where nv.minimo_anual <= s.total_anual order by nv.minimo_anual desc limit 1), 1))::int
$$;

create function privado.puntos_base(p_total numeric) returns numeric
language sql stable security definer set search_path = '' as
$$ select p_total / 1000 * puntos_por_mil from public.negocio $$;

create function privado.nuevo_codigo_bono() returns text
language plpgsql volatile security definer set search_path = '' as $$
declare v text; v_abc constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  loop
    v := 'CM-' || (select string_agg(substr(v_abc, 1 + (get_byte(b, i) % 32), 1), '')
      from (select decode(replace(gen_random_uuid()::text, '-', ''), 'hex') as b) x, generate_series(0, 5) i);
    exit when not exists (select 1 from public.bonos where codigo = v);
  end loop;
  return v;
end $$;

create function privado.texto(p_tipo text, p_clienta uuid, p_dias int default null,
  p_estilista text default null, p_servicio text default null, p_inicio timestamptz default null) returns text
language sql stable security definer set search_path = '' as $$
  select replace(replace(replace(replace(replace(replace(a.mensaje,
    '{nombre}', split_part(c.nombre, ' ', 1)),
    '{dias}', coalesce(p_dias, a.valor)::text),
    '{estilista}', coalesce(split_part(p_estilista, ' ', 1), 'nosotras')),
    '{servicio}', coalesce(lower(p_servicio), 'servicio')),
    '{fecha}', coalesce(to_char(p_inicio at time zone 'America/Bogota', 'DD/MM'), '')),
    '{hora}', coalesce(replace(replace(lower(to_char(p_inicio at time zone 'America/Bogota', 'FMHH12:MI AM')), 'am', 'a. m.'), 'pm', 'p. m.'), ''))
  from public.automatizaciones a, public.clientas c where a.codigo = p_tipo and c.id = p_clienta
$$;

create function privado.crear_cita(p_clienta uuid, p_servicio uuid, p_estilista uuid, p_inicio timestamptz,
  p_origen text, p_descuento int) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid; v_s public.servicios; v_e public.estilistas; v_a public.automatizaciones;
begin
  select * into v_s from public.servicios where id = p_servicio and activo;
  if not found then raise exception 'Ese servicio ya no está disponible.'; end if;
  select * into v_e from public.estilistas where id = p_estilista and activa;
  if not found then raise exception 'Esa estilista ya no está disponible.'; end if;
  if not exists (select 1 from public.estilista_servicios where estilista_id = p_estilista and servicio_id = p_servicio) then
    raise exception '% no realiza ese servicio.', split_part(v_e.nombre, ' ', 1);
  end if;
  if p_inicio < now() - interval '15 minutes' then raise exception 'Esa hora ya pasó.'; end if;
  begin
    insert into public.citas (clienta_id, servicio_id, estilista_id, inicio, fin, origen, descuento_pct)
    values (p_clienta, p_servicio, p_estilista, p_inicio, p_inicio + make_interval(mins => v_s.duracion_min), p_origen, p_descuento)
    returning id into v_id;
  exception when exclusion_violation then
    raise exception 'Ese horario se acaba de ocupar. Elige otra hora.' using errcode = 'P0001';
  end;
  select * into v_a from public.automatizaciones where codigo = 'recordatorio';
  if v_a.activa then
    insert into public.mensajes (clienta_id, cita_id, tipo, texto, programado_para)
    values (p_clienta, v_id, 'recordatorio',
      privado.texto('recordatorio', p_clienta, null, v_e.nombre, v_s.nombre, p_inicio),
      greatest(now(), p_inicio - make_interval(hours => v_a.valor)));
  end if;
  return v_id;
end $$;

create function privado.horas_libres(p_servicio uuid, p_fecha date, p_estilista uuid)
returns table (estilista_id uuid, inicio timestamptz)
language sql stable security definer set search_path = '' as $$
  select e.id, h.ini
  from public.negocio n
  join public.servicios s on s.id = p_servicio and s.activo
  join public.estilista_servicios es on es.servicio_id = s.id
  join public.estilistas e on e.id = es.estilista_id and e.activa and (p_estilista is null or e.id = p_estilista)
  cross join lateral (
    select (p_fecha::timestamp + make_interval(mins => m)) at time zone 'America/Bogota' as ini
    from generate_series(greatest(e.entra_min, n.abre_min), least(e.sale_min, n.cierra_min) - s.duracion_min, n.intervalo_min) m) h
  where extract(dow from p_fecha)::int = any (e.dias) and extract(dow from p_fecha)::int = any (n.dias_atencion)
    and h.ini > now()
    and not exists (select 1 from public.citas c where c.estilista_id = e.id and c.estado in ('confirmada','en_atencion')
      and tstzrange(c.inicio, c.fin) && tstzrange(h.ini, h.ini + make_interval(mins => s.duracion_min)))
    and not exists (select 1 from public.bloqueos b where b.estilista_id = e.id
      and tstzrange(b.inicio, b.fin) && tstzrange(h.ini, h.ini + make_interval(mins => s.duracion_min)))
$$;

-- Registra venta + puntos + movimiento de caja. Todo cobro pasa por aquí.
create function privado.cobrar(p_tipo text, p_clienta uuid, p_estilista uuid, p_cita uuid, p_subtotal numeric,
  p_descuento numeric, p_metodo text, p_nota text, p_base_puntos numeric, p_concepto text) returns public.ventas
language plpgsql security definer set search_path = '' as $$
declare v_caja uuid := privado.caja_abierta(); v_m public.metodos_pago; v public.ventas; v_puntos int := 0;
begin
  select * into v_m from public.metodos_pago where codigo = p_metodo and activo;
  if not found then raise exception 'Elige un método de pago.'; end if;
  if v_m.cuenta_ingreso and p_clienta is not null then v_puntos := privado.puntos_de(p_clienta, p_base_puntos); end if;
  insert into public.ventas (tipo, clienta_id, estilista_id, cita_id, subtotal, descuento, total, metodo_pago, es_ingreso, nota, puntos, usuario_id)
  values (p_tipo, p_clienta, p_estilista, p_cita, p_subtotal, p_descuento, p_subtotal - p_descuento, p_metodo,
    v_m.cuenta_ingreso, nullif(trim(p_nota), ''), v_puntos, auth.uid())
  returning * into v;
  insert into public.caja_movimientos (caja_id, tipo, concepto, metodo_pago, valor, venta_id)
  values (v_caja, 'ingreso', p_concepto, p_metodo, v.total, v.id);
  if v_puntos > 0 then
    insert into public.movimientos_puntos (clienta_id, tipo, puntos, detalle, venta_id)
    values (p_clienta, 'ganados', v_puntos, p_concepto, v.id);
  end if;
  return v;
end $$;

-- ───────────── Agenda ─────────────
create function public.horas_disponibles(p_servicio uuid, p_fecha date, p_estilista uuid default null)
returns table (estilista_id uuid, inicio timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform privado.exigir('agenda');
  return query select * from privado.horas_libres(p_servicio, p_fecha, p_estilista) h order by h.inicio;
end $$;

create function public.agendar_cita(p_clienta uuid, p_servicio uuid, p_estilista uuid, p_inicio timestamptz) returns uuid
language plpgsql security definer set search_path = '' as $$
begin
  if not privado.puede_todo('agenda') then raise exception 'No tienes permiso para agendar.' using errcode = '42501'; end if;
  return privado.crear_cita(p_clienta, p_servicio, p_estilista, p_inicio, 'interna', 0);
end $$;

create function privado.cita_editable(p_cita uuid) returns public.citas
language plpgsql security definer set search_path = '' as $$
declare v public.citas;
begin
  perform privado.exigir('agenda');
  select * into v from public.citas where id = p_cita for update;
  if not found or (privado.es_estilista() and v.estilista_id is distinct from privado.mi_estilista()) then
    raise exception 'No encontramos esa cita en tu agenda.' using errcode = '42501';
  end if;
  if v.estado not in ('confirmada','en_atencion') then raise exception 'Esa cita ya está cerrada.'; end if;
  return v;
end $$;

create function public.cambiar_estado_cita(p_cita uuid, p_estado text) returns void
language plpgsql security definer set search_path = '' as $$
declare v public.citas := privado.cita_editable(p_cita);
begin
  if p_estado not in ('en_atencion','no_asistio','cancelada') then raise exception 'Estado no válido.'; end if;
  if v.estado = 'en_atencion' and p_estado <> 'cancelada' then raise exception 'La atención ya empezó.'; end if;
  update public.citas set estado = p_estado where id = p_cita;
  if p_estado in ('no_asistio','cancelada') then
    delete from public.mensajes where cita_id = p_cita and estado = 'programado';
  end if;
end $$;

create function public.registrar_atencion(p_cita uuid, p_servicios uuid[], p_estilista uuid, p_metodo text,
  p_nota text default null, p_codigo_bono text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_c public.citas := privado.cita_editable(p_cita);
  v_n public.negocio; v_cl public.clientas; v_e public.estilistas; v_b public.bonos; v public.ventas; v_a public.automatizaciones;
  v_sub numeric; v_desc numeric; v_base numeric; v_cant int; v_nombres text; v_costo int; v_con_canje int;
  v_saldo int; v_primera boolean; v_token uuid;
begin
  select * into v_n from public.negocio;
  -- Bloquear a la clienta serializa el saldo de puntos
  select * into v_cl from public.clientas where id = v_c.clienta_id for update;
  select * into v_e from public.estilistas where id = p_estilista and activa;
  if not found then raise exception 'Elige la estilista que atendió.'; end if;
  if privado.es_estilista() and p_estilista is distinct from privado.mi_estilista() then
    raise exception 'Solo puedes registrar tus propias atenciones.' using errcode = '42501';
  end if;
  select count(*), sum(precio), sum(coalesce(puntos, privado.puntos_base(precio))), string_agg(nombre, ' + ' order by nombre)
    into v_cant, v_sub, v_base, v_nombres
  from public.servicios where id = any (p_servicios) and activo;
  if v_cant = 0 then raise exception 'Selecciona al menos un servicio.'; end if;
  v_desc := round(v_sub * v_c.descuento_pct / 100);
  v_primera := not exists (select 1 from public.ventas where clienta_id = v_cl.id and tipo = 'atencion');

  if p_metodo = 'bono' then
    select * into v_b from public.bonos where codigo = upper(trim(p_codigo_bono)) for update;
    if not found then raise exception 'No encontramos ese código de bono.'; end if;
    if v_b.redimido_en is not null then raise exception 'Ese bono ya está redimido.'; end if;
    if v_b.vence < privado.hoy() then raise exception 'Ese bono ya está vencido.'; end if;
    if v_b.tipo = 'servicio' and p_servicios <> array[v_b.servicio_id] then
      raise exception 'Ese bono cubre solo el servicio que se regaló.';
    elsif v_b.tipo = 'valor' and v_b.valor < v_sub - v_desc then
      raise exception 'El bono no alcanza para cubrir el total.';
    end if;
  elsif p_metodo = 'puntos' then
    select count(*), coalesce(sum(x.puntos), 0) into v_con_canje, v_costo from (
      select min(k.puntos) as puntos from public.canjes k
      where k.activo and k.servicio_id = any (p_servicios) group by k.servicio_id) x;
    if v_con_canje < v_cant then raise exception 'Alguno de los servicios no está en el catálogo de canje.'; end if;
    select coalesce(sum(puntos), 0) into v_saldo from public.movimientos_puntos where clienta_id = v_cl.id;
    if v_saldo < v_costo then raise exception 'Le faltan % puntos para ese canje.', v_costo - v_saldo; end if;
  end if;

  v := privado.cobrar('atencion', v_cl.id, p_estilista, p_cita, v_sub, v_desc, p_metodo, p_nota,
    case when v_sub > 0 then v_base * (v_sub - v_desc) / v_sub else 0 end, v_nombres || ' · ' || v_cl.nombre);
  insert into public.venta_items (venta_id, servicio_id, descripcion, categoria, total, comision_pct)
  select v.id, s.id, s.nombre, s.categoria, s.precio - round(s.precio * v_c.descuento_pct / 100), v_e.comision_pct
  from public.servicios s where s.id = any (p_servicios) and s.activo;

  if p_metodo = 'bono' then update public.bonos set redimido_en = now() where id = v_b.id; end if;
  if p_metodo = 'puntos' then
    insert into public.movimientos_puntos (clienta_id, tipo, puntos, detalle, venta_id)
    values (v_cl.id, 'canjeados', -v_costo, 'Canje: ' || lower(v_nombres), v.id);
  end if;

  update public.citas set estado = 'atendida', estilista_id = p_estilista where id = p_cita;
  delete from public.mensajes where cita_id = p_cita and estado = 'programado';
  if nullif(trim(p_nota), '') is not null then
    update public.clientas set ultima_nota = trim(p_nota) where id = v_cl.id;
  end if;

  if v_primera and v_cl.referida_por is not null and v_n.bono_referidora > 0 then
    insert into public.bonos (codigo, tipo, valor, compra, para, clienta_id, mensaje, color, vence, origen)
    select privado.nuevo_codigo_bono(), 'valor', v_n.bono_referidora, v_n.nombre, r.nombre, r.id,
      'Gracias por traer a ' || split_part(v_cl.nombre, ' ', 1) || '.',
      (select color from public.plantillas_bono order by predeterminada desc, orden limit 1),
      (privado.hoy() + interval '3 months')::date, 'referido'
    from public.clientas r where r.id = v_cl.referida_por;
  end if;

  select * into v_a from public.automatizaciones where codigo = 'encuesta';
  if v_a.activa then
    insert into public.encuestas (venta_id, clienta_id) values (v.id, v_cl.id) returning token into v_token;
    insert into public.mensajes (clienta_id, tipo, texto, ruta, programado_para)
    values (v_cl.id, 'encuesta', privado.texto('encuesta', v_cl.id, null, v_e.nombre, v_nombres),
      '/encuesta/' || v_token, now() + make_interval(hours => v_a.valor));
  end if;
  return jsonb_build_object('venta_id', v.id, 'total', v.total, 'puntos', v.puntos);
end $$;

-- ───────────── Caja ─────────────
create function public.abrir_caja(p_base numeric) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  perform privado.exigir('caja');
  insert into public.cajas (base, abierta_por) values (p_base, privado.mi_nombre()) returning id into v_id;
  return v_id;
exception when unique_violation then raise exception 'La caja ya está abierta.';
end $$;

create function public.cerrar_caja(p_contado numeric) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_id uuid; v public.cajas;
begin
  perform privado.exigir('caja');
  v_id := privado.caja_abierta();
  perform 1 from public.cajas where id = v_id for update;
  update public.cajas c set cerrada_en = now(), cerrada_por = privado.mi_nombre(), contado = p_contado,
    esperado = c.base + coalesce((select sum(case m.tipo when 'ingreso' then m.valor else -m.valor end)
      from public.caja_movimientos m join public.metodos_pago p on p.codigo = m.metodo_pago
      where m.caja_id = c.id and p.es_efectivo), 0)
  where c.id = v_id returning * into v;
  return jsonb_build_object('esperado', v.esperado, 'contado', v.contado, 'diferencia', v.diferencia);
end $$;

create function public.registrar_movimiento(p_tipo text, p_concepto text, p_metodo text, p_valor numeric) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform privado.exigir('caja');
  if coalesce(p_valor, 0) <= 0 then raise exception 'El valor debe ser mayor que cero.'; end if;
  insert into public.caja_movimientos (caja_id, tipo, concepto, metodo_pago, valor)
  values (privado.caja_abierta(), p_tipo, trim(p_concepto), p_metodo, p_valor);
end $$;

-- ───────────── Ventas ─────────────
create function public.vender_productos(p_items jsonb, p_metodo text, p_clienta uuid default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v public.ventas; v_total numeric := 0; v_nombres text; r record; v_puntos numeric;
begin
  perform privado.exigir('ventas');
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then raise exception 'Agrega al menos un producto.'; end if;
  create temp table if not exists _carrito (producto_id uuid primary key, nombre text, precio numeric, cantidad int) on commit drop;
  truncate pg_temp._carrito;
  for r in select (i ->> 'producto_id')::uuid as id, sum((i ->> 'cantidad')::int)::int as n
           from jsonb_array_elements(p_items) i group by 1 order by 1 loop
    if r.n <= 0 then raise exception 'La cantidad debe ser mayor que cero.'; end if;
    update public.productos set stock = stock - r.n where id = r.id and activo and para_venta and stock >= r.n;
    if not found then
      raise exception 'No hay suficiente inventario de %.', coalesce((select nombre from public.productos where id = r.id), 'ese producto');
    end if;
    insert into pg_temp._carrito select id, nombre, precio, r.n from public.productos where id = r.id;
    insert into public.movimientos_stock (producto_id, cantidad, motivo, usuario_id) values (r.id, -r.n, 'Venta', auth.uid());
  end loop;
  select sum(precio * cantidad), string_agg(nombre || case when cantidad > 1 then ' x' || cantidad else '' end, ' + ')
    into v_total, v_nombres from pg_temp._carrito;
  if p_metodo in ('bono','puntos') then raise exception 'Los productos se pagan con dinero.'; end if;
  v_puntos := privado.puntos_base(v_total);
  v := privado.cobrar('productos', p_clienta, null, null, v_total, 0, p_metodo, null, v_puntos, v_nombres);
  insert into public.venta_items (venta_id, producto_id, descripcion, cantidad, total)
  select v.id, producto_id, nombre, cantidad, precio * cantidad from pg_temp._carrito;
  return jsonb_build_object('total', v.total, 'puntos', v.puntos);
end $$;

create function public.vender_paquete(p_paquete uuid, p_clienta uuid, p_metodo text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v public.ventas; v_p public.paquetes;
begin
  perform privado.exigir('ventas');
  select * into v_p from public.paquetes where id = p_paquete and activo;
  if not found then raise exception 'Ese paquete ya no está disponible.'; end if;
  if p_clienta is null then raise exception 'Elige la clienta.'; end if;
  if p_metodo in ('bono','puntos') then raise exception 'Los paquetes se pagan con dinero.'; end if;
  v := privado.cobrar('paquete', p_clienta, null, null, v_p.precio, 0, p_metodo, null, privado.puntos_base(v_p.precio), v_p.nombre);
  insert into public.venta_items (venta_id, paquete_id, descripcion, total) values (v.id, v_p.id, v_p.nombre, v_p.precio);
  insert into public.paquetes_vendidos (paquete_id, clienta_id, venta_id, vence)
  values (v_p.id, p_clienta, v.id, privado.hoy() + v_p.vigencia_dias);
  return jsonb_build_object('total', v.total, 'puntos', v.puntos);
end $$;

create function public.vender_bono(p_tipo text, p_compra text, p_para text, p_meses int, p_mensaje text, p_color text,
  p_metodo text, p_valor numeric default null, p_servicio uuid default null) returns text
language plpgsql security definer set search_path = '' as $$
declare v_b public.bonos; v public.ventas; v_valor numeric := p_valor; v_desc text;
begin
  perform privado.exigir('bonos');
  if p_metodo in ('bono','puntos') then raise exception 'El bono se paga con dinero.'; end if;
  if p_meses not between 1 and 24 then raise exception 'El vencimiento no es válido.'; end if;
  if coalesce(trim(p_compra), '') = '' or coalesce(trim(p_para), '') = '' then
    raise exception 'Escribe quién compra el bono y para quién es.';
  end if;
  if p_tipo = 'servicio' then
    select precio, nombre into v_valor, v_desc from public.servicios where id = p_servicio and activo;
    if not found then raise exception 'Elige el servicio del bono.'; end if;
  end if;
  if coalesce(v_valor, 0) <= 0 then raise exception 'El valor del bono debe ser mayor que cero.'; end if;
  insert into public.bonos (codigo, tipo, valor, servicio_id, compra, para, mensaje, color, vence)
  values (privado.nuevo_codigo_bono(), p_tipo, v_valor, case when p_tipo = 'servicio' then p_servicio end,
    trim(p_compra), trim(p_para), coalesce(trim(p_mensaje), ''), p_color, (privado.hoy() + make_interval(months => p_meses))::date)
  returning * into v_b;
  v := privado.cobrar('bono', null, null, null, v_valor, 0, p_metodo, null, 0, 'Bono ' || v_b.codigo || ' · ' || coalesce(v_desc, 'valor'));
  insert into public.venta_items (venta_id, bono_id, descripcion, total) values (v.id, v_b.id, 'Bono ' || v_b.codigo, v_valor);
  return v_b.codigo;
end $$;

create function public.redimir_bono(p_codigo text) returns text
language plpgsql security definer set search_path = '' as $$
declare v public.bonos; v_caja uuid;
begin
  perform privado.exigir('caja');
  v_caja := privado.caja_abierta();
  select * into v from public.bonos where codigo = upper(trim(p_codigo)) for update;
  if not found then raise exception 'No encontramos ese código.'; end if;
  if v.redimido_en is not null then raise exception 'Ese bono ya está redimido.'; end if;
  if v.vence < privado.hoy() then raise exception 'Ese bono ya está vencido.'; end if;
  update public.bonos set redimido_en = now() where id = v.id;
  insert into public.caja_movimientos (caja_id, tipo, concepto, metodo_pago, valor)
  values (v_caja, 'ingreso', 'Bono ' || v.codigo || ' · ' || v.para, 'bono', v.valor);
  return v.para;
end $$;

-- ───────────── Puntos ─────────────
create function public.canjear_puntos(p_clienta uuid, p_canje uuid) returns int
language plpgsql security definer set search_path = '' as $$
declare v_k public.canjes; v_saldo int;
begin
  if not privado.puede_todo('puntos','clientas') then raise exception 'No tienes permiso para canjear.' using errcode = '42501'; end if;
  perform 1 from public.clientas where id = p_clienta for update;
  select * into v_k from public.canjes where id = p_canje and activo;
  if not found then raise exception 'Ese canje ya no está disponible.'; end if;
  select coalesce(sum(puntos), 0) into v_saldo from public.movimientos_puntos where clienta_id = p_clienta;
  if v_saldo < v_k.puntos then raise exception 'Le faltan % puntos para ese canje.', v_k.puntos - v_saldo; end if;
  insert into public.movimientos_puntos (clienta_id, tipo, puntos, detalle)
  values (p_clienta, 'canjeados', -v_k.puntos, 'Canje: ' || lower(v_k.nombre));
  return v_saldo - v_k.puntos;
end $$;

create function public.cambiar_regla_puntos(p_puntos int) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not privado.es_admin() then raise exception 'Solo la administradora cambia la regla de puntos.' using errcode = '42501'; end if;
  update public.negocio set puntos_por_mil = p_puntos where unico;
end $$;

-- ───────────── Estilistas ─────────────
create function public.guardar_estilista(p_nombre text, p_celular text, p_dias int[], p_entra int, p_sale int,
  p_comision int, p_servicios uuid[], p_id uuid default null) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid := p_id;
begin
  perform privado.exigir('estilistas');
  if coalesce(trim(p_nombre), '') = '' or coalesce(cardinality(p_dias), 0) = 0 or coalesce(cardinality(p_servicios), 0) = 0 then
    raise exception 'Completa nombre, servicios y días de trabajo.';
  end if;
  if p_sale <= p_entra then raise exception 'La hora de salida debe ser después de la entrada.'; end if;
  if v_id is null then
    insert into public.estilistas (nombre, celular, dias, entra_min, sale_min, comision_pct)
    values (trim(p_nombre), nullif(trim(p_celular), ''), p_dias, p_entra, p_sale, p_comision) returning id into v_id;
  else
    update public.estilistas set nombre = trim(p_nombre), celular = nullif(trim(p_celular), ''), dias = p_dias,
      entra_min = p_entra, sale_min = p_sale, comision_pct = p_comision where id = v_id and activa;
    if not found then raise exception 'No encontramos a esa estilista.'; end if;
  end if;
  delete from public.estilista_servicios where estilista_id = v_id and servicio_id <> all (p_servicios);
  insert into public.estilista_servicios (estilista_id, servicio_id)
  select v_id, unnest(p_servicios) on conflict do nothing;
  return v_id;
end $$;

create function public.eliminar_estilista(p_id uuid, p_reasignar uuid default null) returns int
language plpgsql security definer set search_path = '' as $$
declare v_n int;
begin
  perform privado.exigir('estilistas');
  if (select count(*) from public.estilistas where activa) <= 1 then
    raise exception 'Es la única estilista. Crea otra antes de eliminarla.';
  end if;
  select count(*) into v_n from public.citas where estilista_id = p_id and estado in ('confirmada','en_atencion');
  if v_n > 0 then
    if p_reasignar is null or p_reasignar = p_id or not exists (select 1 from public.estilistas where id = p_reasignar and activa) then
      raise exception 'Elige a quién le pasamos sus citas.';
    end if;
    begin
      update public.citas set estilista_id = p_reasignar where estilista_id = p_id and estado in ('confirmada','en_atencion');
    exception when exclusion_violation then
      raise exception 'Esa estilista ya tiene citas a la misma hora. Elige otra o mueve las citas primero.' using errcode = 'P0001';
    end;
  end if;
  delete from public.bloqueos where estilista_id = p_id and fin > now();
  update public.estilistas set activa = false where id = p_id;
  return v_n;
end $$;

-- ───────────── Inventario y compras ─────────────
create function public.ajustar_stock(p_producto uuid, p_cantidad numeric, p_motivo text) returns numeric
language plpgsql security definer set search_path = '' as $$
declare v numeric;
begin
  perform privado.exigir('prov');
  update public.productos set stock = stock + p_cantidad where id = p_producto and stock + p_cantidad >= 0 returning stock into v;
  if not found then raise exception 'No puedes sacar más de lo que hay en inventario.'; end if;
  insert into public.movimientos_stock (producto_id, cantidad, motivo, usuario_id)
  values (p_producto, p_cantidad, coalesce(nullif(trim(p_motivo), ''), 'Ajuste'), auth.uid());
  return v;
end $$;

create function public.pagar_compra(p_compra uuid, p_metodo text) returns void
language plpgsql security definer set search_path = '' as $$
declare v public.compras; v_caja uuid; v_efectivo boolean; v_prov text;
begin
  perform privado.exigir('prov');
  select * into v from public.compras where id = p_compra for update;
  if not found or v.pagada_en is not null then raise exception 'Esa factura ya está pagada.'; end if;
  select es_efectivo into v_efectivo from public.metodos_pago where codigo = p_metodo and activo and cuenta_ingreso;
  if not found then raise exception 'Elige un método de pago.'; end if;
  select id into v_caja from public.cajas where cerrada_en is null;
  if v_efectivo and v_caja is null then raise exception 'Abre la caja para pagar en efectivo.'; end if;
  update public.compras set pagada_en = now(), metodo_pago = p_metodo where id = p_compra;
  if v_caja is not null then
    select nombre into v_prov from public.proveedores where id = v.proveedor_id;
    insert into public.caja_movimientos (caja_id, tipo, concepto, metodo_pago, valor)
    values (v_caja, 'egreso', 'Factura ' || v.factura || ' · ' || v_prov, p_metodo, v.valor);
  end if;
end $$;

-- ───────────── Mensajes de WhatsApp ─────────────
-- La app prepara y registra los mensajes; el envío es con wa.me hasta conectar la API de WhatsApp Business.
create view privado.ultimo_servicio as
select distinct on (v.clienta_id) v.clienta_id, privado.dia(v.created_at) as fecha, s.nombre as servicio,
  s.dias_retoque, e.nombre as estilista
from public.ventas v join public.venta_items i on i.venta_id = v.id
join public.servicios s on s.id = i.servicio_id left join public.estilistas e on e.id = v.estilista_id
where v.tipo = 'atencion' and v.clienta_id is not null
order by v.clienta_id, v.created_at desc, s.dias_retoque nulls last;

create function privado.con_cita_futura(p uuid) returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.citas where clienta_id = p and estado in ('confirmada','en_atencion') and inicio > now()) $$;

create function public.retoques_pendientes() returns table (clienta_id uuid, nombre text, servicio text, dias int)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not privado.puede_todo('inicio','auto') then return; end if;
  return query
  select c.id, c.nombre, u.servicio, privado.hoy() - u.fecha
  from privado.ultimo_servicio u join public.clientas c on c.id = u.clienta_id
  join public.automatizaciones a on a.codigo = 'retoque' cross join public.negocio n
  where u.dias_retoque is not null and privado.hoy() - u.fecha between u.dias_retoque + a.valor and n.dias_riesgo
    and not privado.con_cita_futura(c.id)
    and not exists (select 1 from public.mensajes m where m.clienta_id = c.id and m.tipo = 'retoque'
      and m.estado <> 'programado' and privado.dia(m.created_at) >= u.fecha)
  order by 4 desc limit 20;
end $$;

create function privado.crear_mensaje(p_clienta uuid, p_tipo text, p_estado text) returns public.mensajes
language plpgsql security definer set search_path = '' as $$
declare v public.mensajes; u record;
begin
  select * into u from privado.ultimo_servicio where clienta_id = p_clienta;
  -- Si ya había uno en cola, se usa ese
  select * into v from public.mensajes where clienta_id = p_clienta and tipo = p_tipo and estado = 'programado' and cita_id is null
    order by created_at desc limit 1 for update;
  if found then
    if p_estado = 'enviado' then
      update public.mensajes set estado = 'enviado', enviado_en = now() where id = v.id returning * into v;
    end if;
    return v;
  end if;
  insert into public.mensajes (clienta_id, tipo, texto, ruta, estado, enviado_en)
  values (p_clienta, p_tipo,
    privado.texto(p_tipo, p_clienta, case when p_tipo = 'retoque' then privado.hoy() - u.fecha end, u.estilista, u.servicio),
    '/agendar', p_estado, case when p_estado = 'enviado' then now() end)
  returning * into v;
  return v;
end $$;

create function public.enviar_mensaje(p_clienta uuid, p_tipo text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v public.mensajes; v_cel text;
begin
  if not privado.puede_todo('inicio','clientas','auto','reportes') then
    raise exception 'No tienes permiso para escribir a clientas.' using errcode = '42501';
  end if;
  if p_tipo not in ('cumple','retoque','reactivacion') then raise exception 'Tipo de mensaje no válido.'; end if;
  select celular into v_cel from public.clientas where id = p_clienta;
  if not found then raise exception 'No encontramos a esa clienta.'; end if;
  v := privado.crear_mensaje(p_clienta, p_tipo, 'enviado');
  return jsonb_build_object('celular', v_cel, 'texto', v.texto, 'ruta', v.ruta);
end $$;

create function public.marcar_mensaje(p_mensaje uuid, p_estado text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not privado.puede_todo('agenda','auto') then raise exception 'No tienes permiso.' using errcode = '42501'; end if;
  if p_estado not in ('enviado','leido','fallido') then raise exception 'Estado no válido.'; end if;
  update public.mensajes set estado = p_estado,
    enviado_en = case when p_estado = 'fallido' then enviado_en else coalesce(enviado_en, now()) end where id = p_mensaje;
end $$;

create function privado.tareas_diarias() returns int
language plpgsql security definer set search_path = '' as $$
declare v_n int := 0; r record; n public.negocio;
begin
  select * into n from public.negocio;
  -- Puntos vencidos: lo ganado antes del corte menos todo lo ya usado o vencido
  insert into public.movimientos_puntos (clienta_id, tipo, puntos, detalle)
  select clienta_id, 'vencidos', -sobra, 'Puntos vencidos' from (
    select clienta_id, coalesce(sum(puntos) filter (where puntos > 0 and created_at < now() - make_interval(months => n.meses_vencen_puntos)), 0)
      + coalesce(sum(puntos) filter (where puntos < 0), 0) as sobra
    from public.movimientos_puntos group by 1) x where sobra > 0;

  for r in
    select c.id, 'cumple' as tipo from public.clientas c join public.automatizaciones a on a.codigo = 'cumple' and a.activa
    where privado.dias_para_cumple(c.cumple_dia, c.cumple_mes) = 0
      and not exists (select 1 from public.mensajes m where m.clienta_id = c.id and m.tipo = 'cumple' and m.created_at > now() - interval '300 days')
    union all
    select u.clienta_id, 'retoque' from privado.ultimo_servicio u join public.automatizaciones a on a.codigo = 'retoque' and a.activa
    where u.dias_retoque is not null and privado.hoy() - u.fecha between u.dias_retoque + a.valor and n.dias_riesgo
      and not privado.con_cita_futura(u.clienta_id)
      and not exists (select 1 from public.mensajes m where m.clienta_id = u.clienta_id and m.tipo = 'retoque' and privado.dia(m.created_at) >= u.fecha)
    union all
    select u.clienta_id, 'reactivacion' from privado.ultimo_servicio u join public.automatizaciones a on a.codigo = 'reactivacion' and a.activa
    where privado.hoy() - u.fecha > a.valor and not privado.con_cita_futura(u.clienta_id)
      and not exists (select 1 from public.mensajes m where m.clienta_id = u.clienta_id and m.tipo = 'reactivacion' and privado.dia(m.created_at) >= u.fecha)
  loop
    perform privado.crear_mensaje(r.id, r.tipo, 'programado');
    v_n := v_n + 1;
  end loop;
  return v_n;
end $$;

create function public.preparar_mensajes() returns int
language plpgsql security definer set search_path = '' as $$
begin
  perform privado.exigir('auto');
  return privado.tareas_diarias();
end $$;

create function public.automatizaciones_resumen() returns table (codigo text, enviados int, resultado int)
language plpgsql stable security definer set search_path = '' as $$
declare v_mes timestamptz := date_trunc('month', now() at time zone 'America/Bogota') at time zone 'America/Bogota';
begin
  perform privado.exigir('auto');
  return query
  select a.codigo, (select count(*)::int from public.mensajes m where m.tipo = a.codigo and m.enviado_en >= v_mes),
    case when a.codigo = 'encuesta'
      then (select count(*)::int from public.encuestas e where e.respondida_en >= v_mes)
      else (select count(distinct m.clienta_id)::int from public.mensajes m join public.citas c on c.clienta_id = m.clienta_id
        and case when a.codigo = 'recordatorio' then c.id = m.cita_id and c.estado = 'atendida'
                 else c.created_at between m.enviado_en and m.enviado_en + interval '30 days' end
        where m.tipo = a.codigo and m.enviado_en >= v_mes) end
  from public.automatizaciones a;
end $$;

-- ───────────── Reportes (respetan RLS de quien consulta) ─────────────
create function public.reporte_ingresos(p_periodo text) returns table (etiqueta text, total numeric)
language sql stable set search_path = '' as $$
  with v as (select (created_at at time zone 'America/Bogota') as t, total from public.ventas
             where es_ingreso and created_at > now() - interval '8 months'),
  tramos as (
    select h as orden, case when h = 12 then '12 m.' when h < 12 then h || ' a. m.' else (h - 12) || ' p. m.' end as etiqueta,
      privado.hoy() + make_interval(hours => h) as desde, privado.hoy() + make_interval(hours => h + 2) as hasta
    from public.negocio n, generate_series(n.abre_min / 60, (n.cierra_min - 1) / 60, 2) h where p_periodo = 'dia'
    union all
    select d, (array['lun','mar','mié','jue','vie','sáb','dom'])[d + 1],
      date_trunc('week', privado.hoy()::timestamp) + make_interval(days => d), date_trunc('week', privado.hoy()::timestamp) + make_interval(days => d + 1)
    from generate_series(0, 6) d where p_periodo = 'semana'
    union all
    select 5 - m, (array['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'])
        [extract(month from privado.hoy()::timestamp - make_interval(months => m))::int],
      date_trunc('month', privado.hoy()::timestamp) - make_interval(months => m), date_trunc('month', privado.hoy()::timestamp) - make_interval(months => m - 1)
    from generate_series(0, 5) m where p_periodo = 'mes')
  select t.etiqueta, coalesce(sum(v.total), 0) from tramos t left join v on v.t >= t.desde and v.t < t.hasta
  group by t.orden, t.etiqueta order by t.orden
$$;

create function public.reporte_servicios(p_desde date, p_hasta date) returns table (servicio text, cantidad int)
language sql stable set search_path = '' as $$
  select s.nombre, count(*)::int from public.venta_items i join public.ventas v on v.id = i.venta_id
  join public.servicios s on s.id = i.servicio_id
  where privado.dia(v.created_at) between p_desde and p_hasta group by s.id, s.nombre order by 2 desc, 1 limit 5
$$;

create function public.reporte_bonos() returns table (etiqueta text, vendidos int, redimidos int)
language sql stable set search_path = '' as $$
  select (array['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'])[extract(month from t.d)::int],
    (select count(*)::int from public.bonos b where b.origen = 'venta' and date_trunc('month', privado.dia(b.created_at)::timestamp) = t.d),
    (select count(*)::int from public.bonos b where date_trunc('month', privado.dia(b.redimido_en)::timestamp) = t.d)
  from (select date_trunc('month', privado.hoy()::timestamp) - make_interval(months => m) as d from generate_series(0, 3) m) t order by t.d
$$;

-- % de clientas atendidas entre 120 y 60 días antes del corte que volvieron en menos de 60 días
create function public.tasa_retorno(p_corte date) returns numeric
language sql stable set search_path = '' as $$
  with base as (select clienta_id, min(created_at) as t from public.ventas
    where tipo = 'atencion' and clienta_id is not null and privado.dia(created_at) between p_corte - 120 and p_corte - 60 group by 1)
  select round(100.0 * count(*) filter (where exists (select 1 from public.ventas v
      where v.clienta_id = b.clienta_id and v.tipo = 'atencion' and v.created_at > b.t and v.created_at < b.t + interval '60 days'))
    / nullif(count(*), 0)) from base b
$$;

create function public.desempeno_estilistas(p_desde date, p_hasta date)
returns table (estilista_id uuid, servicios int, ingresos numeric, repiten_pct int)
language sql stable set search_path = '' as $$
  select e.id, coalesce(x.servicios, 0)::int, coalesce(x.ingresos, 0), coalesce(r.pct, 0)::int
  from public.estilistas e
  left join lateral (select count(i.id) as servicios, sum(i.total) as ingresos from public.ventas v join public.venta_items i on i.venta_id = v.id
    where v.estilista_id = e.id and v.tipo = 'atencion' and privado.dia(v.created_at) between p_desde and p_hasta) x on true
  left join lateral (select round(100.0 * count(*) filter (where n > 1) / nullif(count(*), 0)) as pct from (
    select count(*) as n from public.ventas where estilista_id = e.id and tipo = 'atencion' and clienta_id is not null group by clienta_id) t) r on true
$$;

create function public.liquidacion(p_desde date, p_hasta date)
returns table (estilista_id uuid, nombre text, servicios int, ingresos numeric, a_pagar numeric)
language sql stable set search_path = '' as $$
  select e.id, e.nombre, count(i.id)::int, coalesce(sum(i.total), 0), coalesce(round(sum(i.total * i.comision_pct / 100.0)), 0)
  from public.estilistas e
  left join public.ventas v on v.estilista_id = e.id and v.tipo = 'atencion' and privado.dia(v.created_at) between p_desde and p_hasta
  left join public.venta_items i on i.venta_id = v.id
  group by e.id having e.activa or count(i.id) > 0 order by e.nombre
$$;

create function public.paquetes_activos() returns table (paquete_id uuid, activos int, vendidos_mes int)
language sql stable set search_path = '' as $$
  select paquete_id, count(*) filter (where vence >= privado.hoy())::int,
    count(*) filter (where date_trunc('month', privado.dia(created_at)::timestamp) = date_trunc('month', privado.hoy()::timestamp))::int
  from public.paquetes_vendidos group by 1
$$;

-- ───────────── Usuarios ─────────────
create function public.registrar_acceso() returns void
language sql security definer set search_path = '' as
$$ update public.perfiles set ultimo_acceso = now() where id = auth.uid() $$;

create function public.guardar_usuario(p_id uuid, p_nombre text, p_rol text, p_modulos text[], p_estilista uuid default null) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not privado.es_admin() then raise exception 'Solo la administradora gestiona usuarios.' using errcode = '42501'; end if;
  if p_id = auth.uid() and p_rol <> 'admin' then raise exception 'No puedes quitarte el rol de administradora.'; end if;
  if p_rol = 'admin' and not ('usuarios' = any (p_modulos)) then p_modulos := p_modulos || 'usuarios'::text; end if;
  if p_rol <> 'admin' and exists (select 1 from public.modulos where solo_admin and codigo = any (p_modulos)) then
    raise exception 'Ese módulo es solo para la administradora.';
  end if;
  if p_rol = 'estilista' and p_estilista is null then raise exception 'Elige a qué estilista corresponde este usuario.'; end if;
  update public.perfiles set nombre = trim(p_nombre), rol = p_rol,
    estilista_id = case when p_rol = 'estilista' then p_estilista end where id = p_id;
  if not found then raise exception 'No encontramos a ese usuario.'; end if;
  delete from public.perfil_modulos where perfil_id = p_id and modulo <> all (p_modulos);
  insert into public.perfil_modulos (perfil_id, modulo) select p_id, unnest(p_modulos) on conflict do nothing;
exception when unique_violation then raise exception 'Esa estilista ya tiene un usuario.';
end $$;

create function public.cambiar_estado_usuario(p_id uuid, p_activo boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not privado.es_admin() then raise exception 'Solo la administradora gestiona usuarios.' using errcode = '42501'; end if;
  if p_id = auth.uid() then raise exception 'No puedes desactivar tu propio usuario.'; end if;
  update public.perfiles set activo = p_activo where id = p_id;
end $$;
