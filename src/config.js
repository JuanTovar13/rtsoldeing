// Datos que se cambian sin tocar el diseño.

/** Dirección pública de RT Link. El botón «Solicitar servicio» abre su formulario `#/solicitud`. */
export const RTLINK_URL = 'https://rt-link.vercel.app';

export const RTLINK_SOLICITUD = `${RTLINK_URL.replace(/\/$/, '')}/#/solicitud`;

/** Año en que empezó la empresa (Colombian Security Bogotá, 9 de abril de 2009). */
export const ANIO_INICIO = 2009;

export const CORREO = 'gerencia@rtsoldeing.com';

export const SEDES = {
  bogota: { nombre: 'Bogotá', whatsapp: '573176397909' },
  cali: { nombre: 'Cali', whatsapp: '573176397902' },
};

/**
 * Logos de clientes (archivos en public/img/clientes/). Si la lista está vacía, la sección no se muestra.
 * `invertir: true` para logos blancos sobre fondo transparente, que no se verían sobre blanco.
 */
const c = (nombre, archivo, extra = {}) => ({ nombre, logo: `/img/clientes/${archivo}`, ...extra });
export const CLIENTES = [
  c('Dihego Ltda', 'diheo.webp'),
  c('Hervela', 'hervela.webp'),
  c('H&R Combustibles', 'hyr.webp'),
  c('Taurus Energy Corp. S.A.S', 'taurus.png'),
  c('Integra Soluciones Tecnológicas', 'integra.jpeg'),
  c('Gerdau Diaco', 'gerdau-diaco.jpg'),
  c('Teatro Mayor Julio Mario Santo Domingo', 'teatro-mayor.png'),
  c('Salitre Mágico', 'salitre-magico.jpg'),
  c('Laboratorios Coaspharma', 'coaspharma.png'),
  c('CIE de Colombia S.A.S', 'cie.jpeg'),
  c('Ferricentro', 'ferricentro.png'),
  c('Pelex', 'pelex.png'),
  c('Asocoldro', 'asocoldro.png'),
];
