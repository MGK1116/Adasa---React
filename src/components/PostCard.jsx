import { Link } from "react-router-dom";
import { Clock, ChevronLeft } from "lucide-react";
import { formatShortDate } from "../data/api.js";

export default function PostCard({ post, view = "grid" }) {
  return (
    <article className={`card ${view}`}>
      <Link to={`/blog/${post.id}`} className="card-img">
        <img src={post.image} alt={post.title} loading="lazy" />
        <span className="tag-dark">{post.category}</span>
      </Link>
      <div className="card-body">
        <div className="meta">
          <Clock size={14} /> {post.readTime} دقائق للقراءة <i>•</i> {formatShortDate(post.date)}
        </div>
        <h3><Link to={`/blog/${post.id}`}>{post.title}</Link></h3>
        <p>{post.excerpt}</p>
        <div className="card-foot">
          <div className="author">
            <img src={post.author.avatar} alt="" />
            <div><b>{post.author.name}</b><small>{post.author.role}</small></div>
          </div>
          <Link to={`/blog/${post.id}`} className="round-btn" aria-label="اقرأ"><ChevronLeft size={16} /></Link>
        </div>
      </div>
    </article>
  );
}
