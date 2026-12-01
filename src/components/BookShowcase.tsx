export default function BookShowcase() {
  return <div className="home-books-art">
    {[1, 2, 3].map((book) => <div className={`home-book home-book-${book}`} key={book}>
      <span className="home-book-paper" aria-hidden="true">
        <span /><span /><span />
      </span>
      <span className="home-book-cover">
        <span className="home-book-image"><img src="/books-3d.webp" alt="" loading="lazy" /></span>
        <span className="home-book-brand">
          <span className="home-book-brand-mark"><img src="/logo-transparent.png" alt="" loading="lazy" /></span>
          <span className="home-book-brand-name">جمعية رواء<small>للتنمية الأسرية</small></span>
        </span>
      </span>
    </div>)}
  </div>;
}
