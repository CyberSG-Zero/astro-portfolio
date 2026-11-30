// @ts-check
import { defineConfig } from 'astro/config';

import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Archivos fuente que afectan a cada URL. Se usan para calcular un lastmod real
 * a partir del último commit que tocó cualquiera de ellos (Google prioriza la
 * relectura del sitemap cuando lastmod es fiable).
 */
function sourceFilesFor(pathname) {
  const segments = pathname.split('/').filter(Boolean);
  const lang = segments[0] === 'es' || segments[0] === 'ca' ? segments.shift() : 'en';
  const prefix = lang === 'en' ? '' : `${lang}/`;
  const page = segments.join('/');

  if (!page) return ['src/pages/index.astro', 'src/sections/Home.astro'];

  if (page === 'work') {
    return [`src/pages/${prefix}work/index.astro`, 'src/sections/Work.astro', 'src/data/projects.ts'];
  }

  if (page.startsWith('work/')) {
    const slug = page.slice('work/'.length);
    return [
      lang === 'en' ? `src/pages/work/${slug}.astro` : `src/pages/${lang}/work/[slug].astro`,
      `src/sections/projects/${slug}.astro`,
      'src/data/projects.ts',
    ];
  }

  const sectionNames = { contact: 'Contact', privacy: 'Privacy', terms: 'Terms' };
  const files = [`src/pages/${prefix}${page}.astro`];
  if (sectionNames[page]) files.push(`src/sections/${sectionNames[page]}.astro`);
  if (page === 'privacy' || page === 'terms') files.push('src/i18n/legal.ts');
  return files;
}

function lastModifiedFor(pathname) {
  const files = sourceFilesFor(pathname);
  try {
    const date = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...files], {
      cwd: process.cwd(),
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (date) return new Date(date);
  } catch {
    // Sin git disponible: se cae al mtime del archivo.
  }
  for (const file of files) {
    const fullPath = join(process.cwd(), file);
    if (existsSync(fullPath)) return statSync(fullPath).mtime;
  }
  return new Date(0);
}

// https://astro.build/config
export default defineConfig({
  site: 'https://cybersg.dev',
  adapter: vercel(),
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'ca'],
    routing: {
      // El inglés vive en la raíz; español y catalán se sirven bajo /es y /ca.
      prefixDefaultLocale: false,
    },
  },
  redirects: {
    // Alias antiguo del formulario en español.
    '/gracias': '/es/gracias',
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        return !/\/(gracias|gracies|thank-you-page|404)\/?$/.test(pathname);
      },
      // Canonical y hreflang no usan barra final (salvo la raíz); alineamos el
      // sitemap para evitar redirecciones 308 desde los buscadores.
      serialize(item) {
        const strip = (url) => (url === 'https://cybersg.dev/' ? url : url.replace(/\/$/, ''));
        item.url = strip(item.url);
        if (item.links) {
          item.links = item.links.map((link) => ({ ...link, url: strip(link.url) }));
        }
        item.lastmod = lastModifiedFor(new URL(item.url).pathname);
        return item;
      },
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          es: 'es-ES',
          ca: 'ca-ES',
        },
      },
    }),
  ],
});
