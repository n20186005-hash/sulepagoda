import type { APIRoute } from 'astro';
import { languagesList, buildAlternates } from '../i18n/ui';
import { siteConfig } from '../config';
import { topics } from '../lib/topics';
import { nearbyAlternates, nearbyLanguages, places } from '../lib/nearby';

export const prerender = true;

/** hreflang 值需与实际页面 <html lang> 保持一致 */
const hreflang: Record<string, string> = {
  zh: 'zh-CN',
  en: 'en',
  my: 'my',
  ja: 'ja',
  ko: 'ko',
};

/**
 * 收录各语言首页（条款 / 隐私 / Cookie 设置页已 noindex，不收录），
 * 以及英文长尾专题页。每个 URL 附带 xhtml:link 多语言互指，帮助 Google 按地区匹配。
 */
export const GET: APIRoute = () => {
  const alts = buildAlternates('');
  const lastmod = new Date().toISOString();
  const base = siteConfig.baseUrl.replace(/\/+$/, '');

  const homeUrls = languagesList
    .map((lang) => {
      const alternates = [
        ...languagesList.map(
          (alt) => `    <xhtml:link rel="alternate" hreflang="${hreflang[alt]}" href="${alts[alt]}" />`,
        ),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${alts.xDefault}" />`,
      ].join('\n');

      return [
        '  <url>',
        `    <loc>${alts[lang]}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        alternates,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  // 专题页目前仅英文版本，hreflang 仅声明 en + x-default。
  const topicUrls = topics
    .map((t) => {
      const loc = `${base}/en/${t.slug}/`;
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${loc}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${loc}" />`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  const nearbyUrls = ['', ...places.map((place) => `${place.slug}/`)].flatMap((path) => {
    const alternates = nearbyAlternates(path);
    const links = Object.entries(alternates).map(([lang, url]) =>
      `    <xhtml:link rel="alternate" hreflang="${lang === 'xDefault' ? 'x-default' : hreflang[lang]}" href="${url}" />`,
    );
    return nearbyLanguages.map((lang) => [
      '  <url>',
      `    <loc>${alternates[lang]}</loc>`,
      ...links,
      '  </url>',
    ].join('\n'));
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${homeUrls}
${topicUrls}
${nearbyUrls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
