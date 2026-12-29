-- Casa Mía · Identidad del brandbook: eslogan, ciudad, colores y mensajes que vienen por defecto.
-- Solo cambia lo que sigue igual al valor inicial; lo que ya se haya editado en la app se respeta.
update public.negocio set eslogan = 'La sala de uñas y cabello donde te tienen presente'
where eslogan = 'agenda, clientas y caja en un solo lugar';
update public.negocio set direccion = 'Pereira, Colombia' where direccion = 'Calle 10 # 43-28, Medellín';

update public.niveles n set color = v.nuevo
from (values ('Bronce', '#EFE7DD', '#EFE3D8'), ('Plata', '#E9E9E4', '#F6F4F1'), ('Oro', '#E4E6D9', '#F3E7D0')) v (nombre, antes, nuevo)
where n.nombre = v.nombre and upper(n.color) = v.antes;

update public.plantillas_bono p set color = v.nuevo
from (values ('Casa Mía', '#787F55', '#7D8159'), ('Día de la Madre', '#A88F7A', '#A17751'),
  ('Amor y Amistad', '#B07C74', '#D5AFA1'), ('Navidad', '#5E6442', '#66442E')) v (nombre, antes, nuevo)
where p.nombre = v.nombre and upper(p.color) = v.antes;

update public.plantillas_bono p set mensaje = v.nuevo
from (values
  ('Un regalo para que te consientas. Te esperamos en Casa Mía.', 'Una hora para ti, sin afán y sin listas de pendientes. Te esperamos en Casa Mía.'),
  ('Para la mujer que siempre nos cuida: una tarde para ti en Casa Mía. Feliz día, mamá.', 'Para la que siempre está pendiente de todo: un rato para no estar pendiente de nada. Feliz día, mamá.'),
  ('Porque las amigas también se consienten. Te regalo un rato en Casa Mía.', 'Porque te tengo presente: un rato para ti en Casa Mía.'),
  ('Feliz Navidad. Este diciembre, regálate tiempo para ti en Casa Mía.', 'Feliz Navidad. Un tiempo para ti, sin esperar a que todo esté listo.')) v (antes, nuevo)
where p.mensaje = v.antes;

update public.automatizaciones a set mensaje = v.nuevo
from (values
  ('Hola {nombre}, en Casa Mía queremos celebrarte: tienes una hidratación de regalo. La puedes usar en los próximos {dias} días. ¡Feliz cumpleaños!',
   'Feliz cumpleaños, {nombre}. En Casa Mía te tenemos presente: tienes una hidratación de regalo para usar en los próximos {dias} días.'),
  ('Hola {nombre}, te extrañamos en Casa Mía. Tienes 20% en tu próximo servicio hasta fin de mes. Agenda aquí: {enlace}',
   'Hola {nombre}, en Casa Mía te tenemos presente. Tienes 20% en tu próximo servicio hasta fin de mes. Agenda cuando te quede bien: {enlace}'),
  ('Hola {nombre}, gracias por venir hoy. De 1 a 5, ¿cómo calificas tu visita a Casa Mía? Responde aquí: {enlace}',
   'Hola {nombre}, gracias por tu tiempo hoy. De 1 a 5, ¿cómo te sentiste en Casa Mía? Cuéntanos aquí: {enlace}')) v (antes, nuevo)
where a.mensaje = v.antes;
