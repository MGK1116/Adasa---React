import { Link } from "react-router-dom";
import { Clock, ArrowLeft, Star } from "lucide-react";
import { formatDate } from "../data/api.js";

export default function FeaturedCard({ post }) {
  return (
    <article className="featured">
      <Link to={`/blog/${post.id}`} className="f-img">
        <img src={post.image} alt={post.title} loading="lazy" />
        <span className="star-badge"><Star size={12} fill="currentColor" /> مميز</span>
      </Link>
      <div className="f-body">
        <div className="meta">
          <span className="tag-outline">{post.category}</span>
          <span><Clock size={14} /> {post.readTime} دقائق للقراءة</span>
        </div>
        <h3><Link to={`/blog/${post.id}`}>{post.title}</Link></h3>
        <p>{post.excerpt}</p>
        <div className="f-foot">
          <div className="author">
            <span className="av-dot"><img src={post.author.avatar} alt="" /></span>
            <div><b>{post.author.name}</b><small>{formatDate(post.date)}</small></div>
          </div>
          <Link to={`/blog/${post.id}`} className="read-link">اقرأ المقال <ArrowLeft size={16} /></Link>
        </div>
      </div>
    </article>
  );
}
