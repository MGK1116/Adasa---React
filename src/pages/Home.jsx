import { Link } from "react-router-dom";
import { ArrowLeft, Info, Newspaper, Users, FolderOpen, PenTool } from "lucide-react";
import PostCard from "../components/PostCard.jsx";
import FeaturedCard from "../components/FeaturedCard.jsx";
import SectionHead from "../components/SectionHead.jsx";
import Newsletter from "../components/Newsletter.jsx";
import { categoryIcon } from "../components/Icons.jsx";
import { posts, featuredPosts, categories, authors } from "../data/api.js";

export default function Home() {
  const stats = [
    { Icon: Newspaper, n: "50+", l: "مقالة" },
    { Icon: Users, n: "+10ألف", l: "قارئ" },
    { Icon: FolderOpen, n: categories.length, l: "تصنيفات" },
    { Icon: PenTool, n: authors.length, l: "كاتب" },
  ];
  const latest = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container hero-in">
          <span className="badge-dot"><i />مرحباً بك في عدسة<i /></span>
          <h1>اكتشف <span className="grad">فن</span><br />التصوير الفوتوغرافي</h1>
          <p>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
          <div className="hero-btns">
            <Link to="/blog" className="btn">استكشف المقالات <ArrowLeft size={18} /></Link>
            <Link to="/about" className="btn btn-ghost"><Info size={16} /> اعرف المزيد</Link>
          </div>
          <div className="stats">
            {stats.map(({ Icon, n, l }) => (
              <div key={l} className="stat"><Icon size={22} /><b>{n}</b><small>{l}</small></div>
            ))}
          </div>
        </div>
      </section>

      <section className="container section">
        <SectionHead badge="مميز" title="مقالات مختارة" sub="محتوى منتقى لبدء رحلة تعلمك" to="/blog" cta="عرض الكل" />
        <div className="stack">{featuredPosts.map((p) => <FeaturedCard key={p.id} post={p} />)}</div>
      </section>

      <section className="container section center">
        <h2 className="big">استكشف حسب الموضوع</h2>
        <p className="muted">اعثر على محتوى مصمم حسب اهتماماتك</p>
        <div className="cats">
          {categories.map((c) => {
            const Icon = categoryIcon(c.name);
            return (
              <Link key={c.name} to={`/blog?category=${encodeURIComponent(c.name)}`} className="cat">
                <span className="icon-box"><Icon size={20} /></span>
                <b>{c.name}</b>
                <small>{c.count} مقالة</small>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="container section">
        <SectionHead badge="الأحدث" title="أحدث المقالات" sub="محتوى جديد طازج من المطبعة" to="/blog" cta="عرض جميع المقالات" />
        <div className="posts grid">{latest.map((p) => <PostCard key={p.id} post={p} />)}</div>
      </section>

      <Newsletter />
    </>
  );
}
