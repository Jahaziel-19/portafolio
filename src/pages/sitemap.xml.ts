import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() || 'https://jahaziel.is-a.dev').replace(/\/$/, '');
  const now = new Date().toISOString().split('T')[0];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${base}/</loc>
    <lastmod>${now}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="es" href="${base}/" />
    <xhtml:link rel="alternate" hreflang="en" href="${base}/en/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${base}/" />
  </url>
  <url>
    <loc>${base}/en/</loc>
    <lastmod>${now}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
    <xhtml:link rel="alternate" hreflang="es" href="${base}/" />
    <xhtml:link rel="alternate" hreflang="en" href="${base}/en/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${base}/" />
  </url>
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
