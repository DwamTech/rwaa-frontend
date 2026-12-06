import { books, type BookItem } from "@/data/books";

export function BookModel({ book, linked = false }: { book: BookItem; linked?: boolean }) {
  const cover = <>
    <span className="home-book-paper" aria-hidden="true"><span /><span /><span /></span>
    <span className="home-book-cover">
      <span className="home-book-image"><img src="/books-3d.webp" alt="" loading="lazy" /></span>
      <span className="home-book-brand">
        <span className="home-book-brand-mark"><img src="/logo-transparent.png" alt="" loading="lazy" /></span>
        <span className="home-book-brand-name">جمعية رواء<small>للتنمية الأسرية</small></span>
      </span>
    </span>
  </>;

  return linked
    ? <a className={`home-book home-book-${book.number}`} href={`/books/${book.slug}/`} aria-label={`عرض تفاصيل ${book.title}`} title={`عرض تفاصيل ${book.title}`}>{cover}</a>
    : <div className={`home-book home-book-${book.number}`} aria-hidden="true">{cover}</div>;
}

export default function BookShowcase() {
  return <div className="home-books-art">
    {books.map((book) => <BookModel book={book} linked key={book.slug} />)}
  </div>;
}
