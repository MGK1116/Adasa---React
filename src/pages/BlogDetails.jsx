import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { List, Calendar, Clock, Camera, Tag, Share2, Mail, Twitter, Linkedin, MessageCircle, Link2, Images, ArrowLeft, Check } from "lucide-react";
import { getPost, posts, formatDate, formatShortDate } from "../data/api.js";
import NotFound from "./NotFound.jsx";

export default function BlogDetails() {
  const { id } = useParams();
  const post = getPost(id);
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);


  useEffect(() => {
    if (!post) return;
    const els = post.sections.map((_, i) => document.getElementById(`sec-${i}`)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.id.split("-")[1]))),
      { rootMargin: "-20% 0px -70% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [post]);

  if (!post) return <NotFound />; // تدوينة غير موجودة => 404

  const url = window.location.href;
  const related = posts
    .filter((p) => p.id !== post.id)
    .sort((a, b) => (b.category === post.category) - (a.category === post.category))
    .slice(0, 3);
  const toc = post.sections.map((s, i) => ({ ...s, i })).filter((s) => s.heading);

  const goTo = (i) => document.getElementById(`sec-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };

  return (
    <>
      <div className="container detail-top">
        <Link to="/blog" className="read-link"><ArrowLeft size={16} style={{ transform: "scaleX(-1)" }} /> العودة للمدونة</Link>
        <div className="meta" style={{ marginTop: 18 }}>
          <Link to={`/blog?category=${encodeURIComponent(post.category)}`} className="tag-outline">{post.category}</Link>
          <span><Clock size={14} /> {post.readTime} دقائق للقراءة</span>
        </div>
        <h1 className="detail-title">{post.title}</h1>
        <div className="author big-av">
          <img src={post.author.avatar} alt="" />
          <div><b>{post.author.name}</b><small>{formatDate(post.date)}</small></div>
        </div>
      </div>

      <div className="container detail-grid">
        <article>
          <img className="cover" src={post.image} alt={post.title} />
          {post.excerpt && <blockquote className="quote">"{post.excerpt}"</blockquote>}
          {post.lead && post.lead.split(/\n\s*\n/).map((x, k) => <p key={k} className="lead">{x}</p>)}

          {post.sections.map((s, i) => (
            <section key={i} id={`sec-${i}`} className="art-sec">
              {s.heading && <h2><span className="icon-box sm"><Camera size={18} /></span>{s.heading}</h2>}
              {s.text.split(/\n\s*\n/).map((x, k) => <p key={k}>{x}</p>)}
            </section>
          ))}

          {post.tags.length > 0 && (
            <div className="box">
              <h4><span className="icon-box sm"><Tag size={16} /></span> الوسوم</h4>
              <div className="chips">
                {post.tags.map((t) => <Link key={t} to={`/blog?q=${encodeURIComponent(t)}`} className="chip">#{t}</Link>)}
              </div>
            </div>
          )}

          <div className="box row">
            <h4><span className="icon-box sm"><Share2 size={16} /></span> شارك المقال</h4>
            <div className="share">
              <a target="_blank" rel="noreferrer" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`}><Twitter size={18} /></a>
              <a target="_blank" rel="noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}><Linkedin size={18} /></a>
              <a target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(post.title + " " + url)}`}><MessageCircle size={18} /></a>
              <button onClick={copy} title="نسخ الرابط">{copied ? <Check size={18} /> : <Link2 size={18} />}</button>
            </div>
          </div>

          <div className="box author-box">
            <img src={post.author.avatar} alt="" />
            <div>
              <small className="orange">كاتب المقال</small>
              <h3>{post.author.name}</h3>
              <span className="muted">{post.author.role}</span>
              <p className="muted">{post.author.bio}</p>
            </div>
          </div>
        </article>

        <aside>
          <div className="side">
            {toc.length > 0 && (
              <div className="box">
                <h4><span className="icon-box sm"><List size={16} /></span> محتويات المقال</h4>
                <ul className="toc">
                  {toc.map((s, n) => (
                    <li key={s.i}>
                      <button className={active === s.i ? "on" : ""} onClick={() => goTo(s.i)}>
                        <i>{n + 1}</i>{s.heading}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="box info2">
              <div><Clock size={18} /><b>{post.readTime} دقائق للقراءة</b><small>وقت القراءة</small></div>
              <div><Calendar size={18} /><b>{formatShortDate(post.date)}</b><small>تاريخ النشر</small></div>
            </div>
            <div className="box nl-side">
              <span className="icon-box"><Mail size={20} /></span>
              <h4>لا تفوّت جديدنا</h4>
              <p className="muted">اشترك للحصول على أحدث المقالات</p>
              <Link to="/blog" className="btn full">تصفح المزيد</Link>
            </div>
          </div>
        </aside>
      </div>

      <section className="container related">
        <div className="sec-head">
          <div className="title-ico">
            <span className="icon-box"><Images size={20} /></span>
            <div><h2>مقالات قد تعجبك</h2><p className="muted">استكشف المزيد من المحتوى المميز</p></div>
          </div>
          <Link to="/blog" className="read-link">عرض الكل <ArrowLeft size={16} /></Link>
        </div>
        <div className="posts grid">
          {related.map((p) => (
            <Link key={p.id} to={`/blog/${p.id}`} className="card rel">
              <div className="card-img"><img src={p.image} alt={p.title} loading="lazy" /><span className="tag-orange">{p.category}</span></div>
              <div className="card-body">
                <h3>{p.title}</h3>
                <div className="card-foot">
                  <div className="author"><img src={p.author.avatar} alt="" /><b>{p.author.name}</b></div>
                  <small className="muted">{p.readTime} دقائق للقراءة</small>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
