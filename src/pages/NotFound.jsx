import { Link } from "react-router-dom";
import { Home } from "lucide-react";
export default function NotFound() {
  return (
    <div className="container section center notfound">
      <h1 className="grad">404</h1>
      <h2>الصفحة غير موجودة</h2>
      <p className="muted">يبدو أن اللقطة التي تبحث عنها خرجت من الإطار.</p>
      <Link to="/" className="btn"><Home size={16} /> العودة للرئيسية</Link>
    </div>
  );
}
