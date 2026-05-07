import { noticias, getNoticiasRecientes } from "@/lib/noticias";
import { getNoticiaImageByCategoria } from "@/lib/unsplashImages";
import { getStockImage } from "@/lib/stockImage";

const FEATURED_SLUG = "bacanora-liderazgo-denominacion-origen-2026";

function pickImage({ id, categoria }) {
  const img = categoria
    ? getNoticiaImageByCategoria(categoria)
    : null;
  return {
    src: img?.src ?? getStockImage(id, 1280, 720),
    alt: img?.alt ?? "",
  };
}

const featured = noticias.find((n) => n.slug === FEATURED_SLUG);
const featuredImg = pickImage({
  id: FEATURED_SLUG,
  categoria: featured?.categoria ?? "Cultura y Patrimonio",
});

const featuredBanner = featured
  ? {
      id: FEATURED_SLUG,
      tipo: "noticia",
      titulo: featured.titulo,
      resumen: featured.extracto,
      imagen: featuredImg.src,
      imagenAlt: featuredImg.alt,
      link: `/acciones-de-gobierno/noticias/${FEATURED_SLUG}`,
      fecha: featured.fecha,
    }
  : null;

const noticiasDestacadas = getNoticiasRecientes(4)
  .filter((n) => n.slug !== FEATURED_SLUG)
  .slice(0, 3)
  .map((n) => {
    const img = pickImage({ id: n.slug, categoria: n.categoria });
    return {
      id: n.slug,
      tipo: "noticia",
      titulo: n.titulo,
      resumen: n.extracto,
      imagen: img.src,
      imagenAlt: img.alt,
      link: `/acciones-de-gobierno/noticias/${n.slug}`,
      fecha: n.fecha,
    };
  });

export const bannersUnificados = featuredBanner
  ? [featuredBanner, ...noticiasDestacadas]
  : noticiasDestacadas;
