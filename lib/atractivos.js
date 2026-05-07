import { getStockImage } from "@/lib/stockImage";

const HD = (tags) => getStockImage(tags, 1600, 900);

const BACANORA_LAT = 28.9833;
const BACANORA_LON = -109.4167;

export const atractivos = [
  {
    slug: 'cuna-del-bacanora',
    nombre: 'Cuna del Bacanora',
    tipo: 'turismo',
    categoria: 'Patrimonio destilado',
    ubicacion: 'Vinatas tradicionales del municipio',
    descripcionCorta: 'Vinatas tradicionales, agave Pacífica y denominación de origen que protege a 35 municipios serranos.',
    descripcionLarga: 'Bacanora es la cuna del destilado sonorense con denominación de origen desde el año 2000. Las vinatas tradicionales del municipio mantienen vivas las técnicas centenarias de producción a partir del agave Pacífica, sobreviviendo a 70 años de prohibición durante la Ley Seca de Plutarco Elías Calles. La D.O. del bacanora cubre 35 municipios serranos del este de Sonora donde crece el agave en estado silvestre.',
    portada: "/images/bacanora/galeria-bacanora.jpg",
    galeria: [
      { src: "/images/bacanora/galeria-bacanora.jpg", alt: 'Patrimonio del bacanora — destilado sonorense' },
      { src: HD('agave,plant,desert,sonora'), alt: 'Agave Pacífica en su tierra natal' },
      { src: HD('mexico,artisanal,distillation,wood'), alt: 'Proceso artesanal de destilación' },
    ],
    coordenadas: { lat: BACANORA_LAT, lon: BACANORA_LON },
    horario: 'Visitas a vinatas con guía local',
    destacado: true,
  },
  {
    slug: 'templo-san-ignacio-de-loyola',
    nombre: 'Templo de San Ignacio de Loyola',
    tipo: 'turismo',
    categoria: 'Patrimonio religioso',
    ubicacion: 'Centro de Bacanora',
    descripcionCorta: 'Joya colonial del siglo XVIII con 22 piezas catalogadas por el INAH en 2015.',
    descripcionLarga: 'En el corazón del pueblo se alza el Templo de San Ignacio de Loyola, joya colonial del siglo XVIII que alberga 22 piezas catalogadas por el INAH — esculturas, vestimentas y objetos litúrgicos que narran 400 años de historia. Es el centro espiritual de Bacanora y monumento clave del patrimonio sacro de la sierra sonorense.',
    portada: "/images/bacanora/cultura-bacanora.jpg",
    galeria: [
      { src: "/images/bacanora/cultura-bacanora.jpg", alt: 'Templo de San Ignacio de Loyola' },
      { src: HD('mexico,church,bell-tower,architecture'), alt: 'Detalle del campanario' },
      { src: HD('mexico,church,interior,altar,catholic'), alt: 'Interior del templo' },
    ],
    coordenadas: { lat: BACANORA_LAT, lon: BACANORA_LON },
    horario: 'Misa diaria — consultar horario en parroquia',
    destacado: true,
  },
  {
    slug: 'sierra-madre-occidental',
    nombre: 'Sierra Madre Occidental',
    tipo: 'turismo',
    categoria: 'Naturaleza',
    ubicacion: 'Sierras La Joya, Sandoval y Campanera',
    descripcionCorta: 'Sierras que enmarcan a Bacanora a 452 msnm con paisajes serranos del este de Sonora.',
    descripcionLarga: 'Bacanora se ubica a 452 msnm en la Sierra Madre Occidental, rodeada por las sierras de La Joya, Sandoval y Campanera. La región ofrece paisajes serranos típicos del este de Sonora con vegetación de matorral, formaciones rocosas y vistas panorámicas. El ecosistema sostiene la biodiversidad que permite el crecimiento del agave Pacífica.',
    portada: HD('sierra,sonora,mountain,landscape'),
    galeria: [
      { src: HD('sierra-madre,mountain,sunrise,mexico'), alt: 'Sierra Madre Occidental al amanecer' },
      { src: HD('sonora,desert,hill,vegetation'), alt: 'Sierra de La Joya' },
      { src: HD('mexico,mountain,rocks,landscape'), alt: 'Paisaje serrano de Bacanora' },
    ],
    coordenadas: { lat: BACANORA_LAT, lon: BACANORA_LON },
    horario: 'Acceso libre — recomendado guía local',
    destacado: true,
  },
  {
    slug: 'tradicion-opata',
    nombre: 'Tradición Ópata',
    tipo: 'turismo',
    categoria: 'Cultura indígena',
    ubicacion: 'Municipio de Bacanora',
    descripcionCorta: 'Cultura indígena ópata-jova: Vacat noraca, gastronomía, topónimos y tradiciones vivas.',
    descripcionLarga: 'El nombre Bacanora proviene del idioma ópata Vacat noraca: "carrizo en la ladera". La cultura ópata-jova pervive en topónimos, gastronomía y tradiciones que se mantienen vivas generación tras generación. La región del este de Sonora fue territorio histórico de los pueblos ópatas, evangelizados por los jesuitas en el siglo XVII bajo el sistema de reducciones.',
    portada: HD('mexico,traditional,opata,indigenous,sonora'),
    galeria: [
      { src: HD('mexico,traditional,gastronomy,corn'), alt: 'Gastronomía tradicional de raíz ópata' },
      { src: HD('mexico,handcraft,tradition,sonora'), alt: 'Tradición serrana sonorense' },
      { src: HD('mexico,celebration,community,village'), alt: 'Comunidad ópata-jova' },
    ],
    coordenadas: { lat: BACANORA_LAT, lon: BACANORA_LON },
    horario: 'Tradición viva todo el año',
    destacado: true,
  },
  {
    slug: 'patrimonio-bacanora',
    nombre: 'Patrimonio del Bacanora',
    tipo: 'cultura',
    categoria: 'Identidad y orgullo',
    ubicacion: 'Municipio de Bacanora',
    descripcionCorta: 'Identidad, resistencia y orgullo sonorense en torno al destilado del agave Pacífica.',
    descripcionLarga: 'El bacanora no es solo un destilado: es identidad, resistencia y orgullo sonorense. Las técnicas centenarias del agave Pacífica sobrevivieron clandestinas durante 70 años de prohibición, y hoy son patrimonio cultural protegido por denominación de origen. Cada botella cuenta la historia de una comunidad serrana que nunca dejó de destilar.',
    portada: HD('agave,bottle,mexico,distillery'),
    galeria: [
      { src: HD('agave,plant,sonora,sun'), alt: 'Técnicas centenarias del agave Pacífica' },
      { src: HD('mexico,mezcal,wood,artisanal'), alt: 'Identidad serrana' },
      { src: HD('mexico,distillery,traditional,sonora'), alt: 'Vinata tradicional' },
    ],
    coordenadas: { lat: BACANORA_LAT, lon: BACANORA_LON },
    horario: 'Patrimonio cultural permanente',
    destacado: true,
  },
  {
    slug: 'templo-historico',
    nombre: 'Templo Histórico',
    tipo: 'cultura',
    categoria: 'Centro espiritual',
    ubicacion: 'Centro de Bacanora',
    descripcionCorta: 'Tres siglos de arte sacro y devoción comunitaria en torno al Templo de San Ignacio.',
    descripcionLarga: 'El Templo de San Ignacio de Loyola es el centro espiritual de Bacanora desde el siglo XVIII. Tres siglos de arte sacro, devoción comunitaria y celebraciones religiosas se concentran en sus muros y en las 22 piezas catalogadas por el INAH. La comunidad participa activamente en la conservación de este patrimonio.',
    portada: HD('mexico,colonial,church,old,sonora'),
    galeria: [
      { src: HD('mexico,church,sacred,art,catholic'), alt: 'Arte sacro del templo' },
      { src: HD('mexico,procession,catholic,community'), alt: 'Devoción comunitaria' },
      { src: HD('mexico,church,interior,colonial'), alt: 'Interior histórico' },
    ],
    coordenadas: { lat: BACANORA_LAT, lon: BACANORA_LON },
    horario: 'Visitas previas a misa diaria',
    destacado: false,
  },
  {
    slug: 'herencia-jesuita',
    nombre: 'Herencia Jesuita',
    tipo: 'cultura',
    categoria: 'Patrimonio histórico',
    ubicacion: 'Bacanora — Pueblo de visita',
    descripcionCorta: 'Pueblo de visita de la misión de San Javier de Arivechi desde 1627, arquitectura y celebraciones jesuitas.',
    descripcionLarga: 'Bacanora fue fundada en 1627 como pueblo de visita de la misión de San Javier de Arivechi por el jesuita Pedro Méndez. La herencia jesuita pervive en la arquitectura del Templo de San Ignacio de Loyola, en las celebraciones religiosas y en las costumbres comunitarias que combinan sincréticamente la tradición ópata con la fe católica.',
    portada: HD('jesuit,mission,colonial,mexico'),
    galeria: [
      { src: HD('mexico,colonial,architecture,sonora'), alt: 'Arquitectura jesuita' },
      { src: HD('mexico,celebration,religious,colonial'), alt: 'Celebraciones que conservan la tradición misional' },
      { src: HD('mexico,old,colonial,village'), alt: 'Pueblo de visita histórico' },
    ],
    coordenadas: { lat: BACANORA_LAT, lon: BACANORA_LON },
    horario: 'Patrimonio permanente',
    destacado: false,
  },
  {
    slug: 'gastronomia-serrana',
    nombre: 'Gastronomía Serrana',
    tipo: 'cultura',
    categoria: 'Sabores de Bacanora',
    ubicacion: 'Cocinas tradicionales del municipio',
    descripcionCorta: 'Carne asada, machaca, tortillas de harina, caldo de queso, frijoles puercos, chiltepín y bacanora.',
    descripcionLarga: 'La gastronomía serrana de Bacanora combina sabores ópatas y tradiciones rancheras del noreste de Sonora: carne asada al brasero, machaca con huevo, tortillas de harina hechas a mano, caldo de queso, frijoles puercos, chiltepín del cerro y, por supuesto, el bacanora como destilado emblemático que acompaña las celebraciones.',
    portada: HD('mexico,carne-asada,grill,sonora'),
    galeria: [
      { src: HD('mexico,tortilla,harina,sonora'), alt: 'Tortillas de harina y caldo de queso' },
      { src: HD('mexico,frijoles,chiltepin,sonora'), alt: 'Frijoles puercos y chiltepín' },
      { src: HD('mexico,traditional,kitchen,grill'), alt: 'Cocina tradicional serrana' },
    ],
    coordenadas: { lat: BACANORA_LAT, lon: BACANORA_LON },
    horario: 'Sabores de todo el año',
    destacado: false,
  },
];

export function getAtractivoPorSlug(slug) {
  return atractivos.find((a) => a.slug === slug) || null;
}

export function getAtractivosCercanos(slugActual, limit = 3) {
  const actual = getAtractivoPorSlug(slugActual);
  const tipo = actual?.tipo;
  return atractivos
    .filter((a) => a.slug !== slugActual && (tipo ? a.tipo === tipo : true))
    .slice(0, limit);
}

export const gastronomia = {
  platillos: [
    'Carne asada',
    'Machaca',
    'Tortillas de harina',
    'Caldo de queso',
    'Frijoles puercos',
    'Chiltepín del cerro',
  ],
  dulces: [
    'Bacanora (destilado)',
    'Conservas serranas',
    'Quesos artesanales',
  ],
};

export const artesanias = [
  'Tehuas',
  'Monturas',
  'Escobas de palma',
  'Cintos serranos',
];

export default atractivos;
