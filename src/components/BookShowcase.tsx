import { books, type BookItem } from "@/data/books";

export function BookModel({ book, linked = false }: { book: BookItem; linked?: boolean }) {
  const coverNumber = ((book.number - 1) % 3) + 1;
  const className = `home-book home-book-${coverNumber} home-book-edition-${book.number}`;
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
    ? <a className={className} href={`/books/${book.slug}/`} aria-label={`عرض تفاصيل ${book.title}`} title={`عرض تفاصيل ${book.title}`}>{cover}</a>
    : <div className={className} aria-hidden="true">{cover}</div>;
}

export default function BookShowcase({ limit = 3 }: { limit?: number }) {
  return <div className="home-books-art">
    {books.slice(0, limit).map((book) => <BookModel book={book} linked key={book.slug} />)}
  </div>;
}
