export default function Pagination({ page, total, onChange }) {
  if (total <= 1) return null;
  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => onChange(page - 1)}>السابق</button>
      {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
        <button key={n} className={n === page ? "on" : ""} onClick={() => onChange(n)}>{n}</button>
      ))}
      <button disabled={page === total} onClick={() => onChange(page + 1)}>التالي</button>
    </div>
  );
}
