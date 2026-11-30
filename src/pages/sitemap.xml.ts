import { posts } from '../posts';

const pages = ['/', '/services/', '/pricing/', '/work/', '/about/', '/faq/', '/free-audit/', '/book-online/', '/blog/', '/privacy/', '/terms/', '/disclaimer/', '/accessibility/'];

export function GET() {
  const site = 'https://www.she2shemedia.com';
  // Posts carry a last-updated date (their `updated` front matter, or the publish date) so Google
  // knows to recheck a post after it's revised. The blog page takes the newest post's date.
  const day = (d: string | Date) => new Date(d).toISOString().slice(0, 10);
  const postDate = (p: (typeof posts)[number]) => day(p.frontmatter.updated ?? p.frontmatter.date);
  const newest = posts.map(postDate).sort().pop();
  const urls: { loc: string; lastmod?: string }[] = [
    ...pages.map((u) => ({ loc: u, lastmod: u === '/blog/' ? newest : undefined })),
    ...posts.map((p) => ({ loc: `/post/${p.slug}/`, lastmod: postDate(p) })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${site}${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
