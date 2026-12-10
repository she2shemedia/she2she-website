// Blog posts live as Markdown in src/content/posts/. Each file name is its URL: /post/<file name>.
// Posts in src/content/held/ are kept for reference but not published.
export interface PostMeta { title: string; date: string; updated?: string; author: string; description: string; image: string; swellAccent?: string }

// The Swell: posts from this date on also get a flip-through magazine issue at /swell/<slug>/.
export const SWELL_START = "2026-12-03";
export const inSwell = (p: { frontmatter: PostMeta }) => +new Date(p.frontmatter.date) >= +new Date(SWELL_START);
export interface Post { slug: string; frontmatter: PostMeta; Content: any }

const files = import.meta.glob<{ frontmatter: PostMeta; Content: any }>('./content/posts/*.md', { eager: true });

export const posts: Post[] = Object.entries(files)
  .map(([path, mod]) => ({ slug: path.split('/').pop()!.replace(/\.md$/, ''), frontmatter: mod.frontmatter, Content: mod.Content }))
  .sort((a, b) => +new Date(b.frontmatter.date) - +new Date(a.frontmatter.date));

export const formatDate = (d: string | Date) =>
  new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

// Issues of The Swell. Every post counts as an issue, numbered from the oldest post (No. 01),
// but only posts from SWELL_START on get a flip-through page.
const issueNo = (slug: string) => String(posts.length - posts.findIndex((p) => p.slug === slug)).padStart(2, '0');
export const swellIssues = posts.filter(inSwell).slice().reverse()
  .map((post) => ({ post, no: issueNo(post.slug) }));
export const swellNo = (slug: string) => swellIssues.find((i) => i.post.slug === slug)?.no;
