import { Link } from "react-router-dom";
import { Twitter, Github, Linkedin, Youtube } from "lucide-react";
import { categories, siteInfo } from "../data/api.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="logo f-logo"><span className="logo-sq">ع</span><b>عدسة</b></Link>
          <p className="muted">{siteInfo.description}</p>
          <div className="socials">
            {[[Twitter, "twitter"], [Github, "github"], [Linkedin, "linkedin"], [Youtube, "youtube"]].map(([I, k]) => (
              <a key={k} href={siteInfo.social?.[k] || "#"} target="_blank" rel="noreferrer"><I size={18} /></a>
            ))}
          </div>
        </div>
        <div>
          <h4>استكشف</h4>
          <Link to="/">الرئيسية</Link><Link to="/blog">المدونة</Link><Link to="/about">من نحن</Link>
          <Link to="/terms">شروط الاستخدام</Link><Link to="/privacy">سياسة الخصوصية</Link>
        </div>
        <div>
          <h4>التصنيفات</h4>
          {categories.map((c) => <Link key={c.name} to={`/blog?category=${encodeURIComponent(c.name)}`}>{c.name}</Link>)}
        </div>
        <div>
          <h4>ابقَ على اطلاع</h4>
          <p className="muted">اشترك للحصول على أحدث المقالات والتحديثات.</p>
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="أدخل بريدك الإلكتروني" />
            <button className="btn full">اشترك</button>
          </form>
        </div>
      </div>
      <p className="copy">© 2026 عدسة. جميع الحقوق محفوظة.</p>
    </footer>
  );
}
