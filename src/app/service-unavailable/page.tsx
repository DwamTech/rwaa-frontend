export const metadata = {
  title: "تعذر الاتصال بالموقع",
  robots: { index: false, follow: false },
};

export default function UnavailablePage() {
  return <main className="inner-content"><div className="section-shell" role="status">
    <h1>تعذّر الاتصال بالموقع</h1>
    <p>يرجى إعادة المحاولة بعد قليل.</p>
  </div></main>;
}
