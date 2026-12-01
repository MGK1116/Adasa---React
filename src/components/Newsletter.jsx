import { useState } from "react";
import { Mail } from "lucide-react";

export default function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="container section">
      <div className="newsletter">
        <div className="icon-box solid"><Mail size={24} /></div>
        <h2>اشترك في <span className="grad">نشرتنا الإخبارية</span></h2>
        <p>احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
        <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="nl-form">
          <input type="email" required placeholder="أدخل بريدك الإلكتروني" />
          <button className="btn">{done ? "تم الاشتراك ✓" : "اشترك الآن"}</button>
        </form>
        <div className="nl-note">
          <span className="faces">
            {[11, 12, 13].map((n) => <img key={n} src={`https://i.pravatar.cc/60?img=${n}`} alt="" />)}
          </span>
          <span>انضم لـ <b>+10,000</b> مصور</span><i>•</i><span>بدون إزعاج</span><i>•</i><span>إلغاء الاشتراك في أي وقت</span>
        </div>
      </div>
    </section>
  );
}
