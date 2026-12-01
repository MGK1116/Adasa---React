import { useSearchParams } from "react-router-dom";
import { useMemo } from "react";
import { Search, LayoutGrid, List } from "lucide-react";
import PostCard from "../components/PostCard.jsx";
import Pagination from "../components/Pagination.jsx";
import { posts, categories } from "../data/api.js";

const PER_PAGE = 6;

export default function Blog() {

  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const category = params.get("category") || "";
  const view = params.get("view") === "list" ? "list" : "grid";
  const page = Math.max(1, Number(params.get("page")) || 1);

  const update = (changes, resetPage = true) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    if (resetPage) next.delete("page");
    setParams(next, { replace: true });
  };

  const filtered = useMemo(
    () =>
      posts.filter(
        (p) =>
          (!category || p.category === category) &&
          (!q || (p.title + p.excerpt + p.tags.join(" ")).toLowerCase().includes(q.toLowerCase()))
      ),
    [q, category]
  );

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const current = Math.min(page, totalPages || 1);
  const visible = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  return (
    <div className="container section">
      <h1 className="big">المدونة</h1>
      <p className="muted">تصفح جميع المقالات، أو ابحث عن موضوع محدد.</p>

      <div className="toolbar">
        <label className="search-box">
          <Search size={18} />
          <input type="search" placeholder="ابحث عن تدوينة..." value={q} onChange={(e) => update({ q: e.target.value })} />
        </label>
        <select value={category} onChange={(e) => update({ category: e.target.value })}>
          <option value="">كل التصنيفات</option>
          {categories.map((c) => <option key={c.name} value={c.name}>{c.name} ({c.count})</option>)}
        </select>
        <div className="view-toggle">
          <button className={view === "grid" ? "on" : ""} onClick={() => update({ view: "grid" }, false)} title="شبكي"><LayoutGrid size={18} /></button>
          <button className={view === "list" ? "on" : ""} onClick={() => update({ view: "list" }, false)} title="قائمة"><List size={18} /></button>
        </div>
      </div>

      <p className="muted count">{filtered.length} مقالة</p>

      {visible.length ? (
        <div className={`posts ${view}`}>{visible.map((p) => <PostCard key={p.id} post={p} view={view} />)}</div>
      ) : (
        <p className="empty">لا توجد مقالات مطابقة لبحثك.</p>
      )}

      <Pagination page={current} total={totalPages} onChange={(n) => { update({ page: String(n) }, false); window.scrollTo(0, 0); }} />
    </div>
  );
}
