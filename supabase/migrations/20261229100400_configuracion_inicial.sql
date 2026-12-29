-- Casa Mía · 5/5 · Configuración con la que arranca la app (tomada del prototipo).
-- No incluye clientas, estilistas, servicios ni ventas: eso se crea desde la app.
insert into public.negocio (nombre, eslogan, direccion, descuento_referida_pct, bono_referidora, base_caja)
values ('Casa Mía', 'agenda, clientas y caja en un solo lugar', 'Calle 10 # 43-28, Medellín', 15, 15000, 200000);

insert into public.modulos (codigo, nombre, ruta, orden, en_barra_movil, solo_admin) values
  ('inicio','Inicio','/',1,true,false), ('agenda','Agenda','/agenda',2,true,false), ('clientas','Clientas','/clientas',3,true,false),
  ('puntos','Puntos','/puntos',4,false,false), ('bonos','Bonos de regalo','/bonos',5,false,false),
  ('auto','Automatizaciones','/automatizaciones',6,false,false), ('caja','Caja','/caja',7,true,false),
  ('ventas','Ventas','/ventas',8,false,false), ('estilistas','Estilistas','/estilistas',9,false,false),
  ('prov','Proveedores e inventario','/proveedores',10,false,false), ('servicios','Servicios','/servicios',11,false,false),
  ('reportes','Reportes','/reportes',12,false,false), ('usuarios','Usuarios','/usuarios',13,false,true);
insert into public.roles (codigo, nombre, orden) values ('admin','Administradora',1), ('recepcion','Recepción',2), ('estilista','Estilista',3);
insert into public.rol_modulos (rol, modulo) select 'admin', codigo from public.modulos;
insert into public.rol_modulos (rol, modulo) select 'recepcion', unnest(array['inicio','agenda','clientas','puntos','bonos','caja','ventas']);
insert into public.rol_modulos (rol, modulo) select 'estilista', unnest(array['inicio','agenda']);

insert into public.metodos_pago (codigo, nombre, orden, es_efectivo, cuenta_ingreso) values
  ('efectivo','Efectivo',1,true,true), ('transferencia','Transferencia',2,false,true), ('nequi','Nequi',3,false,true),
  ('daviplata','Daviplata',4,false,true), ('tarjeta','Tarjeta',5,false,true), ('bono','Bono',6,false,false), ('puntos','Puntos',7,false,false);
insert into public.categorias (codigo, nombre, orden, es_especialidad) values
  ('manos','Manos',1,true), ('pies','Pies',2,true), ('cabello','Cabello',3,true), ('paquete','Paquete',4,false);
insert into public.origenes (nombre, orden) values ('Instagram',1), ('TikTok',2), ('Google',3), ('Referida',4), ('Pasó por el local',5);
insert into public.tipos_bloqueo (nombre, orden) values ('Almuerzo',1), ('Vacaciones',2), ('Capacitación',3);

insert into public.niveles (nombre, minimo_anual, multiplicador, beneficio, color) values
  ('Bronce', 0, 1, 'Bebida de cortesía', '#EFE7DD'),
  ('Plata', 800000, 1.25, '10% en su mes de cumpleaños', '#E9E9E4'),
  ('Oro', 1800000, 1.5, 'Prioridad en agenda · hidratación gratis cada trimestre', '#E4E6D9');

insert into public.plantillas_bono (nombre, descripcion, mensaje, color, orden, predeterminada) values
  ('Casa Mía', 'Para cualquier ocasión', 'Un regalo para que te consientas. Te esperamos en Casa Mía.', '#787F55', 0, true),
  ('Día de la Madre', 'Mayo', 'Para la mujer que siempre nos cuida: una tarde para ti en Casa Mía. Feliz día, mamá.', '#A88F7A', 1, false),
  ('Amor y Amistad', 'Septiembre', 'Porque las amigas también se consienten. Te regalo un rato en Casa Mía.', '#B07C74', 2, false),
  ('Navidad', 'Diciembre', 'Feliz Navidad. Este diciembre, regálate tiempo para ti en Casa Mía.', '#5E6442', 3, false);

insert into public.automatizaciones (codigo, nombre, descripcion, texto_antes, texto_despues, valor, mensaje, orden) values
  ('cumple','Cumpleaños','WhatsApp el día de su cumpleaños con un regalo.','El regalo vence a los','días.',30,
   'Hola {nombre}, en Casa Mía queremos celebrarte: tienes una hidratación de regalo. La puedes usar en los próximos {dias} días. ¡Feliz cumpleaños!',1),
  ('retoque','Toca retoque','Se le escribe según los días de retoque de cada servicio.','Se escribe','días después de cumplirse el retoque.',0,
   'Hola {nombre}, ya van {dias} días desde tu {servicio}. ¿Te agendamos con {estilista} esta semana? Agenda aquí: {enlace}',2),
  ('reactivacion','Reactivación','Beneficio para clientas que no vienen hace tiempo.','Se prepara para clientas con más de','días sin venir.',45,
   'Hola {nombre}, te extrañamos en Casa Mía. Tienes 20% en tu próximo servicio hasta fin de mes. Agenda aquí: {enlace}',3),
  ('encuesta','Encuesta después del servicio','Una pregunta: ¿cómo calificas tu visita de 1 a 5? Con 3 o menos se crea una alerta; con 5 se pide reseña en Google.','Se programa','horas después del servicio.',2,
   'Hola {nombre}, gracias por venir hoy. De 1 a 5, ¿cómo calificas tu visita a Casa Mía? Responde aquí: {enlace}',4),
  ('recordatorio','Recordatorio de cita','Recuerda a la clienta su próxima cita.','Se programa','horas antes de la cita.',24,
   'Hola {nombre}, te recordamos tu cita de {servicio} con {estilista} el {fecha} a las {hora} en Casa Mía. Si necesitas cambiarla, responde este mensaje.',5);
