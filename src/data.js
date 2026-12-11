import pages from './pages.json';
export { pages };
export const socialProfiles = [
  ['LinkedIn', 'https://www.linkedin.com/in/jaimeberrios08/'],
  ['GitHub', 'https://github.com/JaimeBerrios'],
  ['Behance', 'https://www.behance.net/jaimeberrios'],
  ['Facebook', 'https://www.facebook.com/JaimeBerrios08/'],
  ['Instagram', 'https://www.instagram.com/jaimeberrios08/'],
  ['YouTube', 'https://www.youtube.com/@jaimeberrios08/'],
  ['X / Twitter', 'https://x.com/JaimeBerrios08'],
  ['Pinterest', 'https://www.pinterest.com/JaimeBerrios08/'],
  ['Twitch', 'https://www.twitch.tv/jaimeberrios08'],
  ['ORCID', 'https://orcid.org/0009-0003-0779-5563'],
];
export const profile = {
  name: 'Jaime Fernando Berrios Ortiz',
  linkedin: 'https://www.linkedin.com/in/jaimeberrios08/', github: 'https://github.com/JaimeBerrios',
  photo: '/assets/img/jaime-berrios-perfil-profesional.jpg',
};
export const services = [
  ['terminal', 'Soporte técnico', 'Diagnóstico, atención a usuarios y continuidad para equipos y sistemas POS.', 'soporte-tecnico'],
  ['network', 'Redes e infraestructura', 'Conectividad, configuración y documentación para una operación estable.', 'redes-infraestructura'],
  ['code', 'Desarrollo web', 'Sitios claros, adaptables y pensados para comunicar lo que haces.', 'desarrollo-web'],
  ['chart', 'Analítica digital', 'Eventos, etiquetas y reportes que convierten datos en mejores decisiones.', 'analitica-digital'],
  ['file', 'Documentación técnica', 'Procesos y guías que hacen el conocimiento útil para todo el equipo.', 'servicios-tecnicos'],
];
export const projects = [
  { title: 'Una presencia digital propia', category: 'Web', description: 'Portafolio profesional, estructura de contenido y experiencia adaptable.', slug: 'desarrollo-web', visual: 'web', label: 'PORTAFOLIO PERSONAL' },
  { title: 'Operaciones con seguimiento', category: 'Soporte', description: 'Sistemas POS, inventarios y atención a incidencias del día a día.', slug: 'soporte-tecnico', visual: 'support', label: 'SISTEMAS & OPERACIONES' },
  { title: 'Datos para tomar decisiones', category: 'Analítica', description: 'Google Analytics, Tag Manager y organización de la medición digital.', slug: 'analitica-digital', visual: 'analytics', label: 'MEDICIÓN DIGITAL' },
  { title: 'Conocimiento que permanece', category: 'Documentación', description: 'Guías de soporte, registro de configuraciones y continuidad operativa.', slug: 'servicios-tecnicos', visual: 'docs', label: 'DOCUMENTACIÓN TÉCNICA' },
  { title: 'Activos digitales conectados', category: 'Web', description: 'Organización, mantenimiento y seguimiento de plataformas digitales.', slug: 'activos-digitales-medicion', visual: 'network', label: 'PLATAFORMAS DIGITALES' },
];
export const experience = [
  ['Ago 2023 — Presente', 'Coordinador de Marketing & Trafficker Digital', 'Auditoría y optimización de activos web, Google Analytics, Tag Manager y campañas digitales.'],
  ['Ago 2021 — Jul 2023', 'Gerente de Sucursal', 'Liderazgo operativo, soporte a inventarios y sistemas POS, capacitación y mejora de procesos.'],
  ['Sept 2020 — Ago 2021', 'Experto de Caja', 'Sistemas de facturación, reportes transaccionales y control de información de caja.'],
  ['Ene 2020 — Sept 2020', 'Servicio de Atención al Cliente', 'Atención de primera línea y resolución de requerimientos con plataformas internas.'],
];
export const articles = pages.filter(page => page.kind === 'article' && !page.draft);
export function normalizePath(path) { return path.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/\/$/, '') || '/'; }
export function getPage(path) { return pages.find(page => '/' + page.slug === normalizePath(path)); }
