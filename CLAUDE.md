# CLAUDE.md — Bacanora-v2

Este archivo provee contexto a Claude Code cuando trabaja en este repositorio.

## Identidad del proyecto

**Bacanora-v2** es el Portal Institucional del **H. Ayuntamiento de Bacanora, Sonora** para la administración 2024-2027.

- **Stack**: Next.js 16 (App Router), React 19, Tailwind v4, Framer Motion, Embla Carousel.
- **Origen**: copia exacta del portal Arivechi-v2, personalizada para Bacanora. La estructura técnica (componentes, hooks, rutas) se preserva intacta.
- **Desarrollado por**: Northa Digital (footer obligatorio).

## Datos verificados del municipio

### Geografía y demografía

| Campo | Valor |
|---|---|
| Estado | Sonora |
| Habitantes (Censo INEGI 2020) | 759 |
| Superficie | 1,131.11 km² |
| Altitud | 452 msnm |
| Año de fundación | 1627 |
| Fecha de municipio independiente | 27 de octubre de 1932 |
| Origen del nombre | *Vacat noraca* (ópata): "carrizo en la ladera" |
| Localidades | Bacanora (cabecera), El Destacamento (comisaría), El Encinal (comisaría) |
| Distancias (km) | Hermosillo 280 · Sahuaripa 35 · Obregón 290 · Guaymas 380 |

### Contexto histórico (resumen)

Fundada en 1627 por el misionero jesuita **Pedro Méndez** como pueblo de visita de la misión de **San Javier de Arivechi**. La referencia histórica a Arivechi en este contexto es correcta: en este aspecto Arivechi sí debe aparecer en la narrativa fundacional. La región es cuna del **bacanora**, destilado del agave Pacífica que sobrevivió 70 años de prohibición durante la Ley Seca de Plutarco Elías Calles (1915-1992) y que obtuvo Denominación de Origen en el año 2000 (NOM-168-SCFI-2005). En el centro del pueblo se alza el **Templo de San Ignacio de Loyola**, construcción colonial del siglo XVIII con 22 piezas catalogadas por el INAH.

### Contacto institucional

- **Dirección**: Frente a Plaza Pública s/n, Centro, Bacanora, Sonora, C.P. 85650
- **Teléfono**: 634 101 1086
- **Correo institucional**: bacanoratransparencia2427@gmail.com
- **Horario**: Lunes a viernes, 8:00 - 16:00 hrs
- **Facebook oficial**: https://www.facebook.com/bacanoraayuntamiento (handle: @bacanoraayuntamiento)
- **Portal de transparencia**: https://bacanora.transparenciasonora.org/
- **Portal estatal Sonora**: https://transparencia.sonora.gob.mx/informacion-publica/organismos/9/municipios/1102/bacanora

## Administración 2024-2027

| Cargo | Persona |
|---|---|
| Presidenta Municipal | **Profra. Nora Alicia Biebrich Duarte** (Partido del Trabajo, PT) |
| Inicio de mandato | 16 de septiembre de 2024 |
| Fin de mandato | 15 de septiembre de 2027 |
| Presidenta del DIF | Alondra Gómez |
| Directora del DIF | Luz Elva López |

### Cabildo (estructura)

1 Síndico/a + 3 Regidores/as de mayoría relativa + 2 de representación proporcional.

**Cargos en placeholder** (datos pendientes de publicación oficial — usar la cadena literal "Información disponible próximamente", **nunca inventar nombres**):
- Sindicatura
- Las 5 regidurías
- Secretaría del Ayuntamiento
- Tesorería Municipal

## Identidad visual

### Paleta sienna (Bacanora)

| Variable CSS | Hex | Uso |
|---|---|---|
| `--color-guinda` *(alias semántico)* | `#A0522D` | Sienna principal — color institucional |
| `--color-guinda-deep` | `#704025` | Sienna profundo — fondos hero, footer |
| `--color-guinda-soft` | `#B86E47` | Sienna suave — hover, acentos |
| `--color-dorado` | `#D4A017` | Dorado Northa Digital (sin cambio) |
| `--color-dorado-soft` | `#E8B93A` | Dorado suave (sin cambio) |

> **Nota técnica**: los nombres de variables CSS conservan el prefijo `guinda*` heredado de Arivechi-v2 para evitar refactor masivo de classes Tailwind. En Bacanora, `guinda` es un alias semántico de sienna terracota.

### Assets oficiales

- Escudo oficial: `/images/bacanora/oficial/escudo-bacanora-oficial.png` (descargado de bacanora.transparenciasonora.org)
- Foto de la Presidenta: `/images/bacanora/oficial/nora-biebrich.jpeg`
- Escudo HD para navegación y OG image: `/escudo-bacanora-hd.png`
- Imágenes Bacanora v1: `/images/bacanora/{hero,cultura,turismo,galeria}-bacanora.jpg`

## Reglas estrictas

1. **No mencionar el incidente personal de la Presidenta del 24 de febrero de 2026** en ningún archivo del portal. Tono respetuoso, profesional, institucional siempre.
2. **Nunca inventar nombres** de funcionarios. Donde falten datos del Cabildo → cadena literal `"Información disponible próximamente"`.
3. **No eliminar componentes ni hooks** existentes. Todos siguen siendo útiles. Solo se reemplaza contenido y datos, no estructura técnica.
4. **Footer obligatorio**: "Desarrollado por Northa Digital".
5. La referencia histórica **"misión de San Javier de Arivechi"** en hitos y narrativa fundacional es correcta y debe preservarse — es la contextualización histórica del origen de Bacanora.
6. El sitio es **monolingüe español** (`lang="es"` en `app/layout.js`).
7. **No inventar porcentajes específicos** de SEvAC. Usar placeholders "Por publicar" / "Reportes pendientes de publicación oficial por la Tesorería Municipal".

## Convenciones del codebase

- **Fuente única de identidad**: `lib/municipalConfig.js`. Footer, MainNav, MobileMenu, TermsModal, seo.js leen de aquí — modificar este archivo propaga automáticamente.
- **Datos del cabildo**: `lib/cabildo.js`. Cards (`PresidenteCard`, `SindicaCard`, `RegidorCard`) iteran sobre los exports.
- **Línea del tiempo**: `lib/hitos.js` — array de 8 hitos consumido por `LineaTiempo.jsx` y `ConoceBacanora.jsx`.
- **Atractivos turísticos y culturales**: `lib/atractivos.js` — array unificado con campo `tipo: 'turismo' | 'cultura'`. La página `/turismo` filtra y renderiza dos secciones.
- **Imágenes stock dinámicas**: `lib/stockImage.js` (Lorem Flickr) cuando no hay foto local disponible.
- **Comentarios en código**: por defecto **no agregar comentarios** salvo que el "por qué" no sea obvio. No documentar el "qué" — los identificadores nombrados ya lo explican.

## Comandos útiles

```bash
npm run dev      # servidor de desarrollo
npm run build    # build de producción (verificación obligatoria post-cambios)
npm run lint     # ESLint
```

## Información pendiente (por proporcionar)

Datos que el usuario necesita confirmar para próximas iteraciones:
- Nombres oficiales del Síndico/a y los 5 Regidores
- Nombre del Secretario/a del Ayuntamiento
- Nombre del Tesorero/a Municipal
- Foto oficial completa del cabildo
- Reglamentos municipales específicos de Bacanora (PDFs)
- Contenido del Plan Municipal de Desarrollo 2024-2027
- Aviso de Privacidad oficial (PDF descargable)
