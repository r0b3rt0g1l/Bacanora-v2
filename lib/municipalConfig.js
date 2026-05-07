export const municipalConfig = {
  identidad: {
    nombreCorto: 'Bacanora',
    nombreOficial: 'H. Ayuntamiento de Bacanora',
    nombreCompleto: 'H. Ayuntamiento de Bacanora, Sonora',
    estado: 'Sonora',
    pais: 'México',
    administracion: '2024-2027',
    lema: 'Cuna del Destilado Sonorense',
    lemaOrigen: 'Tradición ópata, herencia jesuita, denominación de origen',
    fundacion: {
      anio: 1627,
      texto: 'Pueblo de visita de la misión de San Javier de Arivechi por el jesuita Pedro Méndez',
    },
    municipioLibre: '27 de octubre de 1932',
    origenNombre: 'Vacat noraca (ópata): "carrizo en la ladera"',
  },

  datos: {
    superficieKm2: 1131.11,
    poblacion2020: 759,
    altitudMsnm: 452,
    anioFundacion: 1627,
    anioMunicipio: 1932,
    lada: '634',
    cp: '85650',
    coordenadas: {
      latStr: '28°59\'N',
      lonStr: '109°25\'O',
      lat: 28.9833,
      lon: -109.4167,
    },
    distancias: {
      hermosillo: 280,
      sahuaripa: 35,
      obregon: 290,
      guaymas: 380,
    },
  },

  localidades: [
    { nombre: 'Bacanora', tipo: 'cabecera' },
    { nombre: 'El Destacamento', tipo: 'comisaría' },
    { nombre: 'El Encinal', tipo: 'comisaría' },
  ],

  contacto: {
    direccion: 'Frente a Plaza Pública s/n, Centro',
    cp: '85650',
    ciudad: 'Bacanora, Sonora',
    direccionCompleta: 'Frente a Plaza Pública s/n, Centro, Bacanora, Sonora, C.P. 85650',
    telefonos: ['634 101 1086'],
    email: 'bacanoratransparencia2427@gmail.com',
    horarios: 'Lunes a viernes, 8:00 - 16:00 hrs',
  },

  redes: {
    facebook: 'https://www.facebook.com/bacanoraayuntamiento',
    facebookHandle: '@bacanoraayuntamiento',
    instagram: null,
    twitter: null,
    youtube: null,
  },

  enlacesExternos: {
    transparenciaAyuntamiento: 'https://bacanora.transparenciasonora.org/',
    transparenciaAyuntamientoSevac: 'https://bacanora.transparenciasonora.org/',
    transparenciaAyuntamientoLeyes: 'https://bacanora.transparenciasonora.org/',
    transparenciaSonora: 'https://transparencia.sonora.gob.mx/informacion-publica/organismos/9/municipios/1102/bacanora',
    plataformaNacionalTransparencia: 'https://www.plataformadetransparencia.org.mx',
    avisoPrivacidadPdf: null,
  },

  paleta: {
    guinda: '#A0522D',
    guindaProfundo: '#704025',
    guindaSuave: '#B86E47',
    dorado: '#D4A017',
    doradoSuave: '#E8B93A',
    crema: '#F5F5DC',
    texto: '#1A1A1A',
    textoSecundario: '#4A4A4A',
    fondo: '#FAFAFA',
    borde: '#E5E5E5',
  },

  servicios: {
    web3FormsKey: '9ee5082d-184c-433f-9faf-ff601b9a945b',
    cloudinaryCloud: 'dtpxt4a2p',
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://bacanora.gob.mx',
  },

  developer: {
    nombre: 'Northa Digital',
    anioActual: 2026,
  },

  identificacionVisual: {
    escudoOficial: '/images/bacanora/oficial/escudo-bacanora-oficial.png',
    escudoHd: '/escudo-bacanora-hd.png',
    fotoPresidenta: '/images/bacanora/oficial/nora-biebrich.jpeg',
  },
};

export default municipalConfig;
