import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

export default function SectionHead({ badge, title, sub, to, cta }) {
  return (
    <div className="sec-head">
      <div>
        {badge && <span className="badge-dot"><i />{badge}<i /></span>}
        <h2>{title}</h2>
        {sub && <p className="muted">{sub}</p>}
      </div>
      {to && <Link to={to} className={badge ? "btn btn-sm" : "read-link"}>{cta} <ChevronLeft size={16} /></Link>}
    </div>
  );
}
