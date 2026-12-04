// =========================================================================
// CONFIGURACIÓN CENTRALIZADA DE ENLACES Y ACTIVOS REALES
// -------------------------------------------------------------------------
// TODO(config): Reemplaza los valores vacíos ("") por tus enlaces definitivos.
// Todo lo que edites aquí se refleja automáticamente en el portafolio (ES/EN).
// =========================================================================

export interface ProjectLinks {
  /** URL en producción. Déjala vacía si el proyecto aún no está publicado. */
  liveUrl: string;
  /** URL del repositorio en GitHub. Vacía si es privado. */
  githubUrl: string;
  /**
   * URL directa de un video .mp4 (Cloudinary).
   * Si está vacía, el proyecto se muestra como "solo galería"
   * (se ocultan las pestañas Video demo / Galería).
   */
  videoUrl: string;
}

export const PROJECT_LINKS: Record<string, ProjectLinks> = {
  'gpi-cards': {
    // TODO(config): URL de producción y repositorio de GPI Cards
    liveUrl: 'https://lealtad.gpi-descubre.com/',
    githubUrl: '',
    videoUrl:
      'https://res.cloudinary.com/fvrhe4ec/video/upload/v1796370874/Video_B2B.mp4',
  },
  'office-express': {
    // TODO(config): URLs de Office Express (y video si llegas a grabarlo)
    liveUrl: '',
    githubUrl: '',
    videoUrl: '',
  },
  'gpi-descubre': {
    liveUrl: 'https://www.gpi-descubre.com/',
    githubUrl: '',
    // TODO(config): video demo (.mp4) de GPI Descubre
    videoUrl: '',
  },
  'mercadito': {
    // TODO(config): URL de producción de Mercadito
    liveUrl: '',
    githubUrl: 'https://github.com/Jahaziel-19/Mercadito',
    videoUrl:
      'https://res.cloudinary.com/fvrhe4ec/video/upload/v1796371066/Mercadito.mp4',
  },
  'inventario': {
    // TODO(config): URL de producción y video demo del Sistema de Inventario
    liveUrl: '',
    githubUrl: 'https://github.com/Jahaziel-19/Inventario-Universitario',
    videoUrl: '',
  },
};

/**
 * Capturas de pantalla (Galería Masonry) por proyecto.
 * Cada valor es la carpeta dentro de src/assets/projects/.
 * TODO(config): sustituye las capturas definitivas y ajusta los títulos.
 */
export const GALLERY_FOLDERS: Record<string, string> = {
  'gpi-cards': 'cards',
  'office-express': 'office-express',
  'gpi-descubre': 'gpi',
  'mercadito': 'ecommerce-api',
  'inventario': 'inventario',
};
