import type { Lang } from '../i18n/ui';
import cardsCover from '../assets/projects/cards/0home.png';
import officeCover from '../assets/projects/office-express/0home.png';
import gpiCover from '../assets/projects/gpi/gpi2.png';
import mercaditoCover from '../assets/projects/ecommerce-api/1.png';
import inventarioCover from '../assets/projects/inventario/1.png';
import { PROJECT_LINKS, GALLERY_FOLDERS } from './site-config';

export interface ProjectDetailRow {
  label: string;
  text: string;
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

export type ProjectId =
  | 'gpi-cards'
  | 'office-express'
  | 'gpi-descubre'
  | 'mercadito'
  | 'inventario';

export interface ProjectItem {
  id: ProjectId;
  title: string;
  status: string;
  isPrototype: boolean;
  /** true si hay videoUrl → se muestran pestañas Video demo / Galería. */
  hasVideo: boolean;
  metaLine: string;
  shortDescription: string;
  synopsis: string;
  tags: string[];
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  videoUrl: string;
  playerCaption: string;
  backdropCss: string;
  mockupType: ProjectId;
  mockupAriaLabel: string;
  gallery: ProjectGalleryItem[];
  details: ProjectDetailRow[];
}

/** Capturas reales disponibles en src/assets/projects/* exportadas por Vite. */
const galleryModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/projects/**/*.png',
  { eager: true },
);

function folderShots(folder: string): ImageMetadata[] {
  return Object.entries(galleryModules)
    .filter(([path]) => path.includes(`/projects/${folder}/`))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, mod]) => mod.default);
}

/**
 * Construye la galería Masonry del proyecto a partir de las capturas reales.
 * TODO(config): sustituye las capturas y los títulos provisionales por los finales.
 */
function buildGallery(id: ProjectId, title: string, lang: Lang): ProjectGalleryItem[] {
  const folder = GALLERY_FOLDERS[id];
  if (!folder) return [];
  const subtitle = lang === 'es' ? 'Captura de pantalla del sistema' : 'System screenshot';
  return folderShots(folder).map((img, index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src: img.src,
      alt: `${title} — ${lang === 'es' ? 'captura' : 'screenshot'} ${num}`,
      title: `${title} — ${num}`,
      subtitle,
    };
  });
}

export const projectsByLang: Record<Lang, ProjectItem[]> = {
  es: [
    {
      id: 'gpi-cards',
      title: 'GPI Cards',
      status: 'En producción',
      isPrototype: false,
      ...PROJECT_LINKS['gpi-cards'],
      hasVideo: Boolean(PROJECT_LINKS['gpi-cards'].videoUrl),
      metaLine: '2026 · Python · Django · PostgreSQL · Google Wallet',
      shortDescription: 'Plataforma de fidelización y tarjetas digitales para cafeterías y negocios locales.',
      synopsis:
        'Plataforma de fidelización digital para cafeterías locales con tarjetas QR, acumulación de visitas, recompensas y pase en Google Wallet.',
      tags: ['Python', 'Django', 'PostgreSQL', 'Google Wallet'],
      stack: ['Python', 'Django', 'PostgreSQL', 'Docker', 'Linux', 'Git'],
      playerCaption: ' Flujo de escaneo QR y actualización en Google Wallet',
      backdropCss: `radial-gradient(circle at 76% 38%, rgba(82,103,245,.30), transparent 48%), url("${cardsCover.src}")`,
      mockupType: 'gpi-cards',
      mockupAriaLabel: 'Vista previa conceptual del panel administrativo y tarjeta de lealtad de GPI Cards',
      gallery: buildGallery('gpi-cards', 'GPI Cards', 'es'),
      details: [
        {
          label: 'QUÉ RESUELVE',
          text: 'Digitaliza los programas de sellos en papel para que cada cafetería dé seguimiento real a visitas, clientes frecuentes y recompensas.',
        },
        {
          label: 'ARQUITECTURA Y API',
          text: 'Backend modular en Django con autenticación por roles, endpoints REST para el lector QR e integración con Google Wallet.',
        },
        {
          label: 'DESPLIEGUE Y ESTADO',
          text: 'Operando en entorno productivo con PostgreSQL, servidor WSGI y proxy inverso.',
        },
      ],
    },
    {
      id: 'office-express',
      title: 'Office Express',
      status: 'Prototipo',
      isPrototype: true,
      ...PROJECT_LINKS['office-express'],
      hasVideo: Boolean(PROJECT_LINKS['office-express'].videoUrl),
      metaLine: '2026 · React · Django · PostgreSQL · REST API',
      shortDescription: 'Catálogo digital para administrar y mostrar productos de papelería y oficina.',
      synopsis:
        'Catálogo digital y gestor administrativo para papelería, diseñado para organizar inventario, categorías y publicación selectiva de artículos.',
      tags: ['React', 'Django', 'PostgreSQL'],
      stack: ['Python', 'Django', 'React', 'PostgreSQL', 'Docker', 'Git'],
      playerCaption: 'Gestión de inventario y catálogo público de papelería',
      backdropCss: `radial-gradient(circle at 75% 40%, rgba(199,237,114,.20), transparent 44%), radial-gradient(circle at 62% 68%, rgba(82,103,245,.28), transparent 52%), url("${officeCover.src}")`,
      mockupType: 'office-express',
      mockupAriaLabel: 'Vista previa conceptual del catálogo de productos de Office Express',
      gallery: buildGallery('office-express', 'Office Express', 'es'),
      details: [
        {
          label: 'QUÉ RESUELVE',
          text: 'Centraliza el catálogo de artículos escolares y de oficina para evitar desactualizaciones entre mostrador y vitrina digital.',
        },
        {
          label: 'ARQUITECTURA Y API',
          text: 'Arquitectura desacoplada con frontend en React y backend en Django REST Framework con permisos granulares para administradores.',
        },
        {
          label: 'DESPLIEGUE Y ESTADO',
          text: 'Prototipo funcional en desarrollo orientado a búsqueda rápida, filtrado por categorías y gestión ágil de existencias.',
        },
      ],
    },
    {
      id: 'gpi-descubre',
      title: 'GPI Descubre',
      status: 'Producto previo',
      isPrototype: true,
      ...PROJECT_LINKS['gpi-descubre'],
      hasVideo: Boolean(PROJECT_LINKS['gpi-descubre'].videoUrl),
      metaLine: '2025 · Django · PostgreSQL · React · Astro',
      shortDescription: 'Plataforma web de descubrimiento de cafeterías locales y reseñas verificadas.',
      synopsis:
        'Aplicación web para reseñas de cafeterías que permite a los usuarios registrarse, iniciar sesión, publicar reseñas y explorar experiencias locales.',
      tags: ['Django', 'PostgreSQL', 'Astro', 'React'],
      stack: ['Python', 'Django', 'React', 'PostgreSQL', 'Linux', 'Git'],
      playerCaption: 'Exploración de cafeterías y publicación de reseñas',
      backdropCss: `radial-gradient(circle at 75% 40%, rgba(199,237,114,.20), transparent 44%), radial-gradient(circle at 62% 68%, rgba(82,103,245,.28), transparent 52%), url("${gpiCover.src}")`,
      mockupType: 'gpi-descubre',
      mockupAriaLabel: 'Vista previa conceptual de la plataforma GPI Descubre',
      gallery: buildGallery('gpi-descubre', 'GPI Descubre', 'es'),
      details: [
        {
          label: 'QUÉ RESUELVE',
          text: 'Facilita que los usuarios descubran cafeterías independientes y compartan reseñas sobre calidad, ambiente y servicio.',
        },
        {
          label: 'ARQUITECTURA Y API',
          text: 'Backend en Django conectado a PostgreSQL con modelado relacional de establecimientos, usuarios y reseñas, consumido desde Astro/React.',
        },
        {
          label: 'DESPLIEGUE Y ESTADO',
          text: 'Desplegado en Vercel y disponible en línea; proyecto base que evolucionó hacia el ecosistema de fidelización GPI Cards.',
        },
      ],
    },
    {
      id: 'mercadito',
      title: 'Mercadito',
      status: 'Académico',
      isPrototype: false,
      ...PROJECT_LINKS['mercadito'],
      hasVideo: Boolean(PROJECT_LINKS['mercadito'].videoUrl),
      metaLine: '2025 · Python · Flask · SQLAlchemy · Flask-Mail',
      shortDescription: 'Backend para comercio electrónico escolar con seguimiento y notificaciones de pedidos.',
      synopsis:
        'Backend robusto construido con Flask y SQLAlchemy para un ecommerce escolar. Implementa autenticación, control de pedidos y notificaciones automáticas con Flask-Mail.',
      tags: ['Python', 'Flask', 'SQLAlchemy', 'Flask-Mail'],
      stack: ['Python', 'Flask', 'PostgreSQL', 'Git'],
      playerCaption: 'Flujo de pedidos, inventario y correo transaccional',
      backdropCss: `radial-gradient(circle at 76% 38%, rgba(82,103,245,.30), transparent 48%), url("${mercaditoCover.src}")`,
      mockupType: 'mercadito',
      mockupAriaLabel: 'Vista previa conceptual del sistema ecommerce escolar Mercadito',
      gallery: buildGallery('mercadito', 'Mercadito', 'es'),
      details: [
        {
          label: 'QUÉ RESUELVE',
          text: 'Centraliza la compra y venta dentro de la comunidad escolar con control de pedidos en tiempo real y confirmación por correo.',
        },
        {
          label: 'ARQUITECTURA Y API',
          text: 'Desarrollado con Flask y SQLAlchemy ORM para integridad transaccional, autenticación segura y envíos asíncronos/transaccionales con Flask-Mail.',
        },
        {
          label: 'DESPLIEGUE Y ESTADO',
          text: 'Proyecto completo con código fuente privado en GitHub y video demostrativo embebido en la sección multimedia.',
        },
      ],
    },
    {
      id: 'inventario',
      title: 'Sistema de Inventario',
      status: 'Académico',
      isPrototype: false,
      ...PROJECT_LINKS['inventario'],
      hasVideo: Boolean(PROJECT_LINKS['inventario'].videoUrl),
      metaLine: '2025 · Django · PostgreSQL · REST API · React',
      shortDescription: 'Control de existencias, movimientos y acceso por roles para una universidad.',
      synopsis:
        'Sistema integral de inventario universitario para gestionar productos, existencias, entradas/salidas y control de acceso basado en roles.',
      tags: ['Django', 'PostgreSQL', 'REST', 'React'],
      stack: ['Python', 'Django', 'React', 'PostgreSQL', 'Git'],
      playerCaption: 'Registro de stock y control de acceso universitario',
      backdropCss: `radial-gradient(circle at 75% 40%, rgba(199,237,114,.22), transparent 46%), url("${inventarioCover.src}")`,
      mockupType: 'inventario',
      mockupAriaLabel: 'Vista previa conceptual del sistema de inventario universitario',
      gallery: buildGallery('inventario', 'Sistema de Inventario', 'es'),
      details: [
        {
          label: 'QUÉ RESUELVE',
          text: 'Elimina el control manual en hojas de cálculo permitiendo rastrear existencias, bajas y responsables por departamento.',
        },
        {
          label: 'ARQUITECTURA Y API',
          text: 'API REST en Django conectada a PostgreSQL con control de permisos por rol e interfaz reactiva en React.',
        },
        {
          label: 'DESPLIEGUE Y ESTADO',
          text: 'Código fuente privado en GitHub con documentación de endpoints y modelo de base de datos relacional.',
        },
      ],
    },
  ],
  en: [
    {
      id: 'gpi-cards',
      title: 'GPI Cards',
      status: 'In production',
      isPrototype: false,
      ...PROJECT_LINKS['gpi-cards'],
      hasVideo: Boolean(PROJECT_LINKS['gpi-cards'].videoUrl),
      metaLine: '2026 · Python · Django · PostgreSQL · Google Wallet',
      shortDescription: 'Digital loyalty and pass platform for local coffee shops and small businesses.',
      synopsis:
        'Digital loyalty platform for local coffee shops featuring QR stamp cards, visit tracking, reward redemptions, and Google Wallet passes.',
      tags: ['Python', 'Django', 'PostgreSQL', 'Google Wallet'],
      stack: ['Python', 'Django', 'PostgreSQL', 'Docker', 'Linux', 'Git'],
      playerCaption: 'QR scan flow and Google Wallet pass update',
      backdropCss:
        'radial-gradient(circle at 78% 35%, rgba(199,237,114,.26), transparent 45%), radial-gradient(circle at 65% 65%, rgba(82,103,245,.34), transparent 55%), linear-gradient(135deg, #1b2238 0%, #243054 50%, #171d2c 100%)',
      mockupType: 'gpi-cards',
      mockupAriaLabel: 'Conceptual preview of GPI Cards admin dashboard and loyalty pass',
      gallery: buildGallery('gpi-cards', 'GPI Cards', 'en'),
      details: [
        {
          label: 'PROBLEM SOLVED',
          text: 'Digitizes paper stamp cards so local coffee shops can reliably track customer visits, retention, and reward redemptions.',
        },
        {
          label: 'ARCHITECTURE & API',
          text: 'Modular Django backend with role-based authentication, REST endpoints for the QR scanner terminal, and Google Wallet integration.',
        },
        {
          label: 'DEPLOYMENT & STATUS',
          text: 'Running in production with PostgreSQL, WSGI server, and reverse proxy. (Ready to update with final metrics and details).',
        },
      ],
    },
    {
      id: 'office-express',
      title: 'Office Express',
      status: 'Prototype',
      isPrototype: true,
      ...PROJECT_LINKS['office-express'],
      hasVideo: Boolean(PROJECT_LINKS['office-express'].videoUrl),
      metaLine: '2026 · React · Django · PostgreSQL · REST API',
      shortDescription: 'Digital catalog to organize and showcase stationery and office supply products.',
      synopsis:
        'Digital catalog and administrative manager for stationery retail, built to organize inventory, categories, and selective product publishing.',
      tags: ['React', 'Django', 'PostgreSQL'],
      stack: ['Python', 'Django', 'React', 'PostgreSQL', 'Docker', 'Git'],
      playerCaption: 'Inventory management and public stationery catalog',
      backdropCss:
        'radial-gradient(circle at 78% 35%, rgba(129,144,255,.30), transparent 45%), radial-gradient(circle at 60% 70%, rgba(199,237,114,.20), transparent 52%), linear-gradient(135deg, #1e2130 0%, #2b314a 55%, #161822 100%)',
      mockupType: 'office-express',
      mockupAriaLabel: 'Conceptual preview of Office Express product catalog',
      gallery: buildGallery('office-express', 'Office Express', 'en'),
      details: [
        {
          label: 'PROBLEM SOLVED',
          text: 'Centralizes school and office supplies inventory so in-store availability stays aligned with the online catalog.',
        },
        {
          label: 'ARCHITECTURE & API',
          text: 'Decoupled architecture featuring a React storefront and Django REST Framework backend with granular admin permissions.',
        },
        {
          label: 'DEPLOYMENT & STATUS',
          text: 'Functional prototype focused on fast search, category filtering, and streamlined stock management.',
        },
      ],
    },
    {
      id: 'gpi-descubre',
      title: 'GPI Descubre',
      status: 'Previous product',
      isPrototype: true,
      ...PROJECT_LINKS['gpi-descubre'],
      hasVideo: Boolean(PROJECT_LINKS['gpi-descubre'].videoUrl),
      metaLine: '2025 · Django · PostgreSQL · React · Astro',
      shortDescription: 'Web platform for discovering local specialty coffee shops and sharing reviews.',
      synopsis:
        'Web application for reviewing and sharing coffee shop ratings, allowing users to sign up, publish reviews, and explore local spots.',
      tags: ['Django', 'PostgreSQL', 'Astro', 'React'],
      stack: ['Python', 'Django', 'React', 'PostgreSQL', 'Linux', 'Git'],
      playerCaption: 'Coffee shop discovery and community reviews',
      backdropCss: `radial-gradient(circle at 75% 40%, rgba(199,237,114,.20), transparent 44%), radial-gradient(circle at 62% 68%, rgba(82,103,245,.28), transparent 52%), url("${gpiCover.src}")`,
      mockupType: 'gpi-descubre',
      mockupAriaLabel: 'Conceptual preview of GPI Descubre platform',
      gallery: buildGallery('gpi-descubre', 'GPI Descubre', 'en'),
      details: [
        {
          label: 'PROBLEM SOLVED',
          text: 'Helps coffee enthusiasts discover independent cafés and read authentic reviews on quality, atmosphere, and service.',
        },
        {
          label: 'ARCHITECTURE & API',
          text: 'Django backend backed by PostgreSQL with relational modeling for venues, user profiles, and reviews consumed by Astro/React.',
        },
        {
          label: 'DEPLOYMENT & STATUS',
          text: 'Live on Vercel; foundational project that evolved into the GPI Cards loyalty ecosystem.',
        },
      ],
    },
    {
      id: 'mercadito',
      title: 'Mercadito',
      status: 'Academic',
      isPrototype: false,
      ...PROJECT_LINKS['mercadito'],
      hasVideo: Boolean(PROJECT_LINKS['mercadito'].videoUrl),
      metaLine: '2025 · Python · Flask · SQLAlchemy · Flask-Mail',
      shortDescription: 'School e-commerce backend with order tracking and automated email notifications.',
      synopsis:
        'Robust backend built with Flask and SQLAlchemy for a school marketplace. Implements authentication, order tracking, and automated email notifications via Flask-Mail.',
      tags: ['Python', 'Flask', 'SQLAlchemy', 'Flask-Mail'],
      stack: ['Python', 'Flask', 'PostgreSQL', 'Git'],
      playerCaption: 'Order tracking flow and transactional email alerts',
      backdropCss: `radial-gradient(circle at 76% 38%, rgba(82,103,245,.30), transparent 48%), url("${mercaditoCover.src}")`,
      mockupType: 'mercadito',
      mockupAriaLabel: 'Conceptual preview of Mercadito school e-commerce system',
      gallery: buildGallery('mercadito', 'Mercadito', 'en'),
      details: [
        {
          label: 'PROBLEM SOLVED',
          text: 'Streamlines campus buying and selling with real-time order status tracking and instant email confirmations.',
        },
        {
          label: 'ARCHITECTURE & API',
          text: 'Built with Flask and SQLAlchemy ORM for transactional integrity, secure authentication, and email dispatch via Flask-Mail.',
        },
        {
          label: 'DEPLOYMENT & STATUS',
          text: 'Complete project with private source code on GitHub and embedded demo video in the media section above.',
        },
      ],
    },
    {
      id: 'inventario',
      title: 'Inventory System',
      status: 'Academic',
      isPrototype: false,
      ...PROJECT_LINKS['inventario'],
      hasVideo: Boolean(PROJECT_LINKS['inventario'].videoUrl),
      metaLine: '2025 · Django · PostgreSQL · REST API · React',
      shortDescription: 'University inventory system with stock tracking, movements, and role access control.',
      synopsis:
        'Comprehensive university inventory management platform supporting product tracking, stock adjustments, and role-based user access control.',
      tags: ['Django', 'PostgreSQL', 'REST', 'React'],
      stack: ['Python', 'Django', 'React', 'PostgreSQL', 'Git'],
      playerCaption: 'Stock tracking and role-based access control',
      backdropCss: `radial-gradient(circle at 75% 40%, rgba(199,237,114,.22), transparent 46%), url("${inventarioCover.src}")`,
      mockupType: 'inventario',
      mockupAriaLabel: 'Conceptual preview of University Inventory System',
      gallery: buildGallery('inventario', 'Inventory System', 'en'),
      details: [
        {
          label: 'PROBLEM SOLVED',
          text: 'Replaces manual spreadsheet tracking with auditable stock movements and department-level accountability.',
        },
        {
          label: 'ARCHITECTURE & API',
          text: 'Django REST API connected to PostgreSQL with role-based permissions and a responsive React frontend.',
        },
        {
          label: 'DEPLOYMENT & STATUS',
          text: 'Open-source repository on GitHub with relational schema and documented API endpoints.',
        },
      ],
    },
  ],
};
