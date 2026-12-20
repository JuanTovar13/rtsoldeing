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
 * Clientes por sector (logos en public/img/clientes/, en WebP). Si no hay clientes, la sección no se muestra.
 * Para agregar uno: sube el logo y añade una línea en su sector. Un sector nuevo es un bloque más.
 */
const c = (nombre, archivo) => ({ nombre, logo: `/img/clientes/${archivo}` });
export const SECTORES_CLIENTES = [
  {
    sector: 'Oil & Gas',
    clientes: [
      c('Dihego Ltda', 'dihego.webp'),
      c('Hervela', 'hervela.webp'),
      c('H&R Combustibles', 'hyr.webp'),
      c('Taurus Energy Corp. S.A.S', 'taurus.webp'),
    ],
  },
  {
    sector: 'Construcción',
    clientes: [
      c('Demostramos Consultores S.A.S', 'demostramos.webp'),
      c('Tecasind, tecnologías y sistemas en seguridad industrial', 'tecasind.webp'),
    ],
  },
  {
    sector: 'Comercial',
    clientes: [
      c('Teatro Mayor Julio Mario Santo Domingo', 'teatro-mayor.webp'),
      c('Accuro', 'accuro.webp'),
      c('Tiendas D1', 'd1.webp'),
      c('Integra Soluciones Tecnológicas', 'integra.webp'),
      c('F&C Consultores', 'fyc-consultores.webp'),
    ],
  },
  {
    sector: 'Industrial',
    clientes: [
      c('Rielco Water Filtering Systems', 'rielco.webp'),
      c('Pelex', 'pelex.webp'),
      c('Coinsi', 'coinsi.webp'),
      c('ACAP Agro Construcciones Avícolas y Porcícolas de Colombia', 'acap.webp'),
    ],
  },
  {
    sector: 'Propiedad horizontal',
    clientes: [
      c('María del Socorro Bonilla, administradora PH', 'maria-socorro-bonilla.webp'),
      c('Seguridad Privada Toronto', 'toronto-seguridad.webp'),
      c('4Home Administración PH', '4home.webp'),
      c('Atlanta Seguridad Privada', 'atlanta-seguridad.webp'),
      c('Convivamos Administradora de Conjuntos', 'convivamos.webp'),
      c('ARGI Administración de Propiedad Horizontal', 'argi.webp'),
    ],
  },
];

/**
 * Proyectos (fotos en public/img/proyectos/). `tipo` debe ser una de las claves de TIPOS_PROYECTO.
 * Para agregar uno: sube la foto en WebP y añade una línea aquí.
 */
export const TIPOS_PROYECTO = {
  electrico: 'Eléctricos',
  solar: 'Solares',
  seguridad: 'Seguridad electrónica',
  puertas: 'Puertas',
  montajes: 'Montajes especializados',
};

const p = (titulo, lugar, tipo, archivo, alt) => ({ titulo, lugar, tipo, foto: `/img/proyectos/${archivo}`, alt });
export const PROYECTOS = [
  p('Construcción de domo para tanque', 'Bioenergy · Puerto López, Meta', 'montajes', 'domo-bioenergy.webp', 'Vista aérea de un domo geodésico de aluminio recién construido junto a un tanque de almacenamiento'),
  p('Instrumentación para sondas de medición', 'Planta Terpel · Apiay, Meta', 'electrico', 'sondas-terpel-apiay.webp', 'Tuberías y canalización eléctrica con sondas de medición instaladas junto a un muro de contención'),
  p('Instalación de sondas', 'Mina Cerrejón', 'electrico', 'cerrejon.webp', 'Técnicos con chaleco y casco instalando sondas junto a tuberías y tanques de combustible'),
  p('Paneles solares Naichi', 'Leticia, Amazonas', 'solar', 'solar-leticia.webp', 'Paneles solares instalados sobre un techo de lámina'),
  p('Inventario para domos', 'Acajutla, El Salvador', 'montajes', 'inventario-domos-acajutla.webp', 'Técnicos con casco revisando contenedores con material para domos en un patio de carga'),
  p('Mantenimiento de subestación', 'Ministerio de Hacienda', 'electrico', 'subestacion-hacienda.webp', 'Transformador de una subestación eléctrica con barrera de seguridad'),
  p('Instalación de domo', 'Acacías, Meta', 'montajes', 'domo-acacias.webp', 'Dos técnicos con arnés trabajando en alturas sobre un domo metálico'),
  p('Instalaciones eléctricas galpones ACAP', 'Puerto Parra, Santander', 'electrico', 'acap-puerto-parra.webp', 'Galpón con extractores y estructura metálica'),
  p('Elaboración de tablero eléctrico', 'Acacías, Meta', 'electrico', 'tablero-acacias.webp', 'Tablero eléctrico con protecciones, borneras y fuente de 24 V'),
  p('Sistema de protección eléctrica', 'Cerros de Santa Bárbara', 'electrico', 'cerros-santa-barbara.webp', 'Técnicos con arnés instalando protección eléctrica en un techo'),
  p('Mantenimiento CCTV', 'Pelex S.A.', 'seguridad', 'pelex-cctv.webp', 'Técnico con casco y arnés haciendo mantenimiento a una cámara de seguridad'),
  p('Cerca eléctrica', 'Edificio Torres de Bacatá', 'seguridad', 'torres-bacata.webp', 'Cerca eléctrica instalada sobre un muro junto a un edificio'),
  p('Mantenimiento de puertas peatonales y vehiculares', 'Torre Central D1', 'puertas', 'puertas-torre-central-d1.webp', 'Técnico con casco ajustando el mecanismo de una puerta de vidrio'),
  p('Mantenimiento de puertas', 'Teatro Mayor Julio Mario Santo Domingo', 'puertas', 'teatro-mayor-puertas.webp', 'Técnico haciendo mantenimiento a una puerta enrollable'),
  p('Puesta a punto de puerta para certificación', 'C.C. North Point', 'puertas', 'north-point.webp', 'Instructivo de uso de una puerta automática junto a un pulsador de parada de emergencia'),
  p('Adecuación de puerta vehicular', 'Torres del Ferrocarril', 'puertas', 'torres-ferrocarril.webp', 'Soldador cortando la estructura metálica de una puerta vehicular'),
];
