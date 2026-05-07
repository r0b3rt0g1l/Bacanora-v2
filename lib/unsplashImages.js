import { getStockImage } from "@/lib/stockImage";

// Imágenes temáticas para todo el portal. Los slots con foto local
// (Bacanora v1) usan rutas /public/images/bacanora/*. El resto se
// resuelve por tags vía Lorem Flickr en lib/stockImage.

const HD = { w: 1920, h: 1080 };
const MD = { w: 1280, h: 720 };
const SM = { w: 900, h: 600 };

function img(tags, size, alt) {
  return {
    src: getStockImage(tags, size.w, size.h),
    alt,
    credit: "Lorem Flickr · Tags: " + tags,
  };
}

export const heroImages = [
  {
    id: "bienvenida",
    src: "/images/bacanora/hero-bacanora.jpg",
    alt: "Vista panorámica de Bacanora, Sonora, enclavada en la Sierra Madre Occidental",
    credit: "Archivo H. Ayuntamiento de Bacanora",
  },
  {
    id: "templo",
    src: "/images/bacanora/cultura-bacanora.jpg",
    alt: "Templo de San Ignacio de Loyola — joya colonial del siglo XVIII en el centro de Bacanora",
    credit: "Archivo H. Ayuntamiento de Bacanora",
  },
  {
    id: "sierra",
    src: getStockImage("sierra,sonora,mountain,landscape", HD.w, HD.h),
    alt: "Sierra Madre Occidental — La Joya, Sandoval y Campanera enmarcan Bacanora a 452 msnm",
    credit: "Lorem Flickr · sierra,sonora,mountain",
  },
  {
    id: "tradicion",
    src: "/images/bacanora/turismo-bacanora.jpg",
    alt: "Tradición ópata y herencia serrana — Vacat noraca, carrizo en la ladera",
    credit: "Archivo H. Ayuntamiento de Bacanora",
  },
  {
    id: "destilado",
    src: "/images/bacanora/galeria-bacanora.jpg",
    alt: "Bacanora — destilado del agave Pacífica con denominación de origen",
    credit: "Archivo H. Ayuntamiento de Bacanora",
  },
  {
    id: "plaza",
    src: getStockImage("plaza,mexico,pueblo,colonial", HD.w, HD.h),
    alt: "Plaza pública de Bacanora frente al Templo de San Ignacio de Loyola",
    credit: "Lorem Flickr · plaza,mexico,pueblo",
  },
  {
    id: "gobierno",
    src: "/images/bacanora/oficial/escudo-bacanora-oficial.png",
    alt: "Escudo oficial del H. Ayuntamiento de Bacanora — Administración 2024-2027",
    credit: "H. Ayuntamiento de Bacanora",
  },
];

export const conoceBacanora = img(
  "mexico,village,colonial,sierra,pueblo",
  MD,
  "Pueblo serrano del este de Sonora con arquitectura tradicional",
);

export const atractivosImages = {
  "cuna-del-bacanora": [
    img("agave,distillery,sonora,mexico", HD, "Vinata tradicional para producción de bacanora"),
    img("agave,plant,desert,sonora", MD, "Agave Pacífica en su tierra natal"),
    img("mexico,artisanal,distillation,wood", MD, "Proceso artesanal de destilación del bacanora"),
  ],
  "templo-san-ignacio": [
    img("mexico,colonial,church,facade,catholic", HD, "Templo de San Ignacio de Loyola — fachada colonial"),
    img("mexico,church,bell-tower,architecture", MD, "Detalle del campanario del templo"),
    img("mexico,church,interior,altar,catholic", MD, "Interior del templo con piezas catalogadas por el INAH"),
  ],
  "sierra-madre": [
    img("sierra-madre,mountain,sunrise,mexico", HD, "Sierra Madre Occidental al amanecer"),
    img("sonora,desert,hill,sierra,vegetation", MD, "Sierra de La Joya, Sandoval y Campanera"),
    img("mexico,mountain,rocks,landscape", MD, "Paisaje serrano de Bacanora a 452 msnm"),
  ],
  "tradicion-opata": [
    img("mexico,traditional,opata,indigenous,sonora", HD, "Cultura ópata viva en la sierra de Sonora"),
    img("mexico,traditional,gastronomy,corn", MD, "Gastronomía tradicional de raíz ópata"),
    img("mexico,handcraft,tradition,sonora", MD, "Topónimos y tradiciones que perviven generación tras generación"),
  ],
  "patrimonio-bacanora": [
    img("agave,bottle,mexico,distillery", HD, "Patrimonio del bacanora — destilado emblemático sonorense"),
    img("agave,plant,sonora,sun", MD, "Técnicas centenarias del agave Pacífica"),
    img("mexico,mezcal,wood,artisanal", MD, "Identidad y orgullo serrano"),
  ],
  "templo-historico": [
    img("mexico,colonial,church,old,sonora", HD, "Centro espiritual de Bacanora con tres siglos de historia"),
    img("mexico,church,sacred,art,catholic", MD, "Arte sacro del templo de San Ignacio"),
    img("mexico,procession,catholic,community", MD, "Devoción comunitaria en torno al templo histórico"),
  ],
  "herencia-jesuita": [
    img("jesuit,mission,colonial,mexico", HD, "Herencia jesuita en Bacanora — pueblo de visita de San Javier de Arivechi"),
    img("mexico,colonial,architecture,sonora", MD, "Arquitectura derivada de la herencia jesuita"),
    img("mexico,celebration,religious,colonial", MD, "Celebraciones que conservan la tradición misional"),
  ],
  "gastronomia-serrana": [
    img("mexico,carne-asada,grill,sonora", HD, "Gastronomía serrana de Bacanora — carne asada al brasero"),
    img("mexico,tortilla,harina,sonora", MD, "Tortillas de harina y caldo de queso"),
    img("mexico,frijoles,chiltepin,sonora", MD, "Frijoles puercos y chiltepín — sabores serranos"),
  ],
};

export const noticiaPlaceholderImages = {
  "obras-publicas": img(
    "mexico,road,construction,rural,machinery",
    SM,
    "Maquinaria trabajando en obras publicas de un camino rural",
  ),
  cultura: img(
    "mexico,culture,traditional,celebration,folklore",
    SM,
    "Celebracion cultural con vestimenta tradicional mexicana",
  ),
  salud: img(
    "mexico,health,clinic,community,vaccination",
    SM,
    "Personal de salud durante jornada de vacunacion comunitaria",
  ),
  educacion: img(
    "mexico,school,classroom,students,education",
    SM,
    "Estudiantes en aula durante actividad escolar",
  ),
  seguridad: img(
    "mexico,rural,road,sierra,landscape",
    SM,
    "Camino rural en zona montanosa",
  ),
  turismo: img(
    "sonora,sierra,mexico,landscape,nature",
    SM,
    "Sierra del este de Sonora con vegetacion caracteristica",
  ),
  patrimonio: img(
    "mexico,colonial,heritage,architecture",
    SM,
    "Patrimonio histórico y arquitectónico de la sierra sonorense",
  ),
  gobierno: img(
    "mexico,government,municipal,building,colonial",
    SM,
    "Edificio institucional historico mexicano",
  ),
  default: img(
    "mexico,municipal,village,colonial,sierra",
    SM,
    "Imagen institucional del H. Ayuntamiento de Bacanora",
  ),
};

export function getNoticiaImageByCategoria(categoria = "") {
  const key = categoria
    .toLowerCase()
    .replace(/í/g, "i")
    .replace(/á/g, "a")
    .replace(/é/g, "e")
    .replace(/ó/g, "o")
    .replace(/ú/g, "u");
  if (key.includes("obra")) return noticiaPlaceholderImages["obras-publicas"];
  if (key.includes("patrimonio")) return noticiaPlaceholderImages.patrimonio;
  if (key.includes("cultura")) return noticiaPlaceholderImages.cultura;
  if (key.includes("salud")) return noticiaPlaceholderImages.salud;
  if (key.includes("educa")) return noticiaPlaceholderImages.educacion;
  if (key.includes("segur")) return noticiaPlaceholderImages.seguridad;
  if (key.includes("turismo")) return noticiaPlaceholderImages.turismo;
  if (
    key.includes("tesor") ||
    key.includes("convocatoria") ||
    key.includes("aviso") ||
    key.includes("secretar")
  )
    return noticiaPlaceholderImages.gobierno;
  return noticiaPlaceholderImages.default;
}

export default {
  heroImages,
  conoceBacanora,
  atractivosImages,
  noticiaPlaceholderImages,
  getNoticiaImageByCategoria,
};
