import BookShowcase from "@/components/BookShowcase";

export default function BooksCollection() {
  return <div className="books-collection">
    <div className="books-collection-heading">
      <span className="section-kicker">مكتبة رواء</span>
      <h2>معرفة تنمو مع الأسرة</h2>
      <p>مساحة لإصدارات الجمعية ومصادر المعرفة التي تدعم الأسرة في رحلتها.</p>
    </div>
    <div className="books-collection-display" role="img" aria-label="ثلاثة نماذج لأغلفة كتب جمعية رواء بألوان الهوية">
      <BookShowcase />
    </div>
    <p className="books-collection-status">الأغلفة المعروضة نماذج تصميمية. ستُضاف الكتب وملفاتها هنا عند نشرها.</p>
  </div>;
}
