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
      <BookShowcase limit={6} />
    </div>
    <div className="books-collection-links">{books.map((book) => <a href={`/books/${book.slug}/`} key={book.slug}><span>{String(book.number).padStart(2, "0")}</span><strong>{book.title}</strong><span>عرض التفاصيل ←</span></a>)}</div>

  </div>;
}
