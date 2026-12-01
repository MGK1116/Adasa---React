import { NavLink, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Search, Aperture, X } from "lucide-react";
import { siteInfo } from "../data/api.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const cls = ({ isActive }) => "pill" + (isActive ? " active" : "");

  const submit = (e) => {
    e.preventDefault();
    navigate(`/blog?q=${encodeURIComponent(q)}`);
    setOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo">
          <span className="logo-icon"><Aperture size={26} /></span>
          <span><b>عدسة</b><small>{siteInfo.tagline}</small></span>
        </Link>

        <nav className="pills">
          <NavLink to="/" end className={cls}>الرئيسية</NavLink>
          <NavLink to="/blog" className={cls}>المدونة</NavLink>
          <NavLink to="/about" className={cls}>من نحن</NavLink>
        </nav>

        <div className="nav-actions">
          {open ? (
            <form onSubmit={submit} className="nav-search">
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث..." />
              <button type="button" onClick={() => setOpen(false)} aria-label="إغلاق"><X size={16} /></button>
            </form>
          ) : (
            <button className="icon-btn" onClick={() => setOpen(true)} aria-label="بحث"><Search size={18} /></button>
          )}
          <Link to="/blog" className="btn btn-sm">ابدأ القراءة</Link>
        </div>
      </div>
    </header>
  );
}
