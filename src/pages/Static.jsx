const Page = ({ title, children }) => (
  <div className="container section static"><h1 className="big">{title}</h1><div className="box"><p>{children}</p></div></div>
);
export const About = () => <Page title="من نحن">عدسة مدونة متخصصة في التصوير الفوتوغرافي، نقدم محتوى عملي ونصائح المحترفين للمبتدئين والمحترفين على حد سواء.</Page>;
export const Terms = () => <Page title="شروط الاستخدام">باستخدامك للموقع فأنت توافق على الشروط التالية... (نص تجريبي).</Page>;
export const Privacy = () => <Page title="سياسة الخصوصية">نحترم خصوصيتك ولا نشارك بياناتك مع أي طرف ثالث... (نص تجريبي).</Page>;
