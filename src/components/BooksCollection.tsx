import BookShowcase from "@/components/BookShowcase";
import { books } from "@/data/books";

export default function BooksCollection() {
  return <div className="books-collection">
    <div className="books-collection-heading">
      <span className="section-kicker">مكتبة رواء</span>
      <h2>معرفة تنمو مع الأسرة</h2>
      <p>مساحة لإصدارات الجمعية ومصادر المعرفة التي تدعم الأسرة في رحلتها.</p>
    </div>
    <div className="books-collection-display">
      <BookShowcase items={books} limit={books.length} showTitles />
    </div>

  </div>;
}
