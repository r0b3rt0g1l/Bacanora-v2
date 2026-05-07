import { heroImages } from "@/lib/unsplashImages";

const META = [
  {
    id: "bienvenida",
    eyebrow: "Cuna del Destilado Sonorense",
    title: "Bienvenidos a Bacanora",
    subtitle:
      "Donde el agave Pacífica se convierte en patrimonio cultural de Sonora desde 1627.",
    cta: { label: "Conoce el Municipio", href: "/turismo" },
    align: "center",
  },
  {
    id: "templo",
    eyebrow: "Patrimonio",
    title: "Templo de San Ignacio de Loyola",
    subtitle:
      "Joya colonial del siglo XVIII con 22 piezas catalogadas por el INAH.",
    cta: { label: "Descubre nuestra historia", href: "/turismo" },
    align: "left",
  },
  {
    id: "sierra",
    eyebrow: "Sierra Madre Occidental",
    title: "452 msnm",
    subtitle:
      "Sierras La Joya, Sandoval y Campanera enmarcan el pueblo en el este de Sonora.",
    cta: { label: "Explora el turismo", href: "/turismo" },
    align: "center",
  },
  {
    id: "tradicion",
    eyebrow: "Tradición Ópata",
    title: "Vacat noraca",
    subtitle:
      "Carrizo en la ladera — el legado ópata pervive en topónimos, gastronomía y tradiciones.",
    cta: { label: "Conoce nuestra cultura", href: "/turismo" },
    align: "left",
  },
  {
    id: "destilado",
    eyebrow: "Denominación de Origen",
    title: "Patrimonio del Bacanora",
    subtitle:
      "35 municipios serranos protegidos por la D.O. desde el año 2000.",
    cta: { label: "Atractivos turísticos", href: "/turismo" },
    align: "center",
  },
  {
    id: "plaza",
    eyebrow: "Cabecera Municipal",
    title: "Plaza Principal",
    subtitle:
      "Centro de Bacanora, frente al Templo de San Ignacio de Loyola.",
    cta: { label: "Cómo llegar", href: "/contacto" },
    align: "right",
  },
  {
    id: "gobierno",
    eyebrow: "Administración 2024-2027",
    title: "H. Ayuntamiento de Bacanora",
    subtitle:
      "Una administración cercana a la gente, con transparencia, rendición de cuentas y trabajo en equipo.",
    cta: { label: "Conoce el Gobierno", href: "/gobierno/directorio" },
    align: "center",
  },
];

const imagesById = Object.fromEntries(heroImages.map((i) => [i.id, i]));

export const heroSlides = META.map((meta) => {
  const img = imagesById[meta.id];
  return {
    ...meta,
    image: img.src,
    alt: img.alt,
    credit: img.credit,
  };
});

export default heroSlides;
