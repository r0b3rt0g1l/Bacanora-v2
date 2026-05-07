// Hitos históricos del municipio de Bacanora.
// Fuente única para los componentes ConoceBacanora (narrativa + timeline)
// y LineaTiempo (scroll horizontal). Las imágenes resuelven contra
// /public/images/bacanora/ + /escudo-bacanora-hd.png; los huecos se
// rellenan dinámicamente con stock vía lib/stockImage.

import { getStockImage } from "@/lib/stockImage";

export const hitos = [
  {
    ano: "1627",
    titulo: "Fundación",
    descripcion:
      "Fundación por el misionero jesuita Pedro Méndez como pueblo de visita de la misión de San Javier de Arivechi para evangelizar a las tribus ópatas-jovas de la región serrana.",
    datoCurioso:
      "Pedro Méndez fue el primer jesuita portugués en establecer misiones en el noroeste de Sonora.",
    imagen: "/images/bacanora/cultura-bacanora.jpg",
    align: "left",
  },
  {
    ano: "s. XVIII",
    titulo: "Templo de San Ignacio de Loyola",
    descripcion:
      "Construcción del Templo de San Ignacio de Loyola, joya colonial que albergaría 22 piezas catalogadas por el INAH — esculturas, vestimentas y objetos litúrgicos.",
    datoCurioso:
      "Las 22 piezas fueron catalogadas oficialmente por el INAH en 2015 como parte del patrimonio histórico nacional.",
    imagen: getStockImage("iglesia,colonial,mexico,sonora", 1280, 720),
    align: "right",
  },
  {
    ano: "1915",
    titulo: "Ley Seca",
    descripcion:
      "La Ley Seca de Plutarco Elías Calles prohíbe la producción artesanal del bacanora durante 70 años, forzando a la tradición vinatera a la clandestinidad.",
    datoCurioso:
      "A pesar de la prohibición, las vinatas serranas mantuvieron viva la tradición destilando en la sierra durante siete décadas.",
    imagen: getStockImage("agave,vintage,mexico,distillery", 1280, 720),
    align: "left",
  },
  {
    ano: "1932",
    titulo: "Municipio independiente",
    descripcion:
      "Bacanora obtiene categoría de municipio independiente del estado de Sonora el 27 de octubre, consolidando su autonomía administrativa.",
    datoCurioso:
      "El decreto fue parte de la reorganización territorial postrevolucionaria de Sonora.",
    imagen: "/images/hitos/palacio-gobierno-hermosillo.jpg",
    align: "right",
  },
  {
    ano: "1992",
    titulo: "Liberación",
    descripcion:
      "Se levanta la prohibición del bacanora después de 70 años de clandestinidad, permitiendo que la tradición vinatera vuelva a la legalidad.",
    datoCurioso:
      "La derogación de la prohibición sentó las bases para la posterior denominación de origen del destilado.",
    imagen: getStockImage("agave,distillery,sonora,mexico", 1280, 720),
    align: "left",
  },
  {
    ano: "2000",
    titulo: "Denominación de Origen",
    descripcion:
      "El bacanora obtiene Denominación de Origen, protegiendo a 35 municipios serranos productores y reconociendo el valor cultural del destilado.",
    datoCurioso:
      "La D.O. del bacanora cubre exclusivamente el área de la Sierra Madre Occidental sonorense donde crece el agave Pacífica.",
    imagen: getStockImage("agave,sonora,tradition,destilado", 1280, 720),
    align: "right",
  },
  {
    ano: "2005",
    titulo: "Norma Oficial",
    descripcion:
      "Publicación de la NOM-168-SCFI-2005, regulación oficial del bacanora que estandariza su producción, etiquetado y comercialización.",
    datoCurioso:
      "La norma garantiza la autenticidad del bacanora frente a destilados similares producidos fuera de la zona protegida.",
    imagen: getStockImage("document,official,mexico,regulation", 1280, 720),
    align: "left",
  },
  {
    ano: "2024",
    titulo: "Nueva administración",
    descripcion:
      "La Profra. Nora Alicia Biebrich Duarte asume la presidencia municipal de Bacanora para el periodo 2024-2027.",
    datoCurioso:
      "Esta administración impulsa la digitalización institucional del municipio con presencia transparente en línea.",
    imagen: null,
    escudo: "/escudo-bacanora-hd.png",
    align: "right",
  },
];

export function getHitoByYear(year) {
  return hitos.find((h) => h.ano === String(year)) ?? null;
}

export default hitos;
