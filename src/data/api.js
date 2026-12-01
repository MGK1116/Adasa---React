import raw from "./posts.json";

const DEFAULT_BIO = "مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.";


const parseContent = (content = "") => {
  const parts = String(content).split(/^##\s+/m);
  const lead = parts[0].trim();
  const sections = parts.slice(1).map((chunk) => {
    const nl = chunk.indexOf("\n");
    return nl === -1
      ? { heading: chunk.trim(), text: "" }
      : { heading: chunk.slice(0, nl).trim(), text: chunk.slice(nl + 1).trim() };
  });
  return { lead, sections };
};

const normalize = (p) => {
  const { lead, sections } = parseContent(p.content);
  return {
    id: String(p.id),
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt ?? "",
    lead,
    sections,
    image: p.image,
    category: p.category,
    date: p.date,
    readTime: parseInt(String(p.readTime).match(/\d+/)?.[0] ?? "5", 10), // "8 دقائق للقراءة" → 8
    featured: !!p.featured,
    tags: p.tags ?? [],
    author: { name: p.author?.name, role: p.author?.role, avatar: p.author?.avatar, bio: p.author?.bio ?? DEFAULT_BIO },
  };
};

export const siteInfo = raw.siteInfo ?? {};
export const posts = (raw.posts ?? []).map(normalize);
export const featuredPosts = posts.filter((p) => p.featured);
export const authors = [...new Set(posts.map((p) => p.author.name))];

export const categories = (raw.categories ?? []).map((c) => ({
  name: c.name,
  count: posts.filter((p) => p.category === c.name).length,
}));
export const getPost = (id) => posts.find((p) => p.id === String(id) || p.slug === id);

const fmt = (opts) => (d) => (d ? new Intl.DateTimeFormat("ar-EG", opts).format(new Date(d)) : "");
export const formatDate = fmt({ day: "numeric", month: "long", year: "numeric" });
export const formatShortDate = fmt({ day: "numeric", month: "long" });
