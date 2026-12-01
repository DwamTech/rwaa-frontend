export default function BookShowcase() {
  return <div className="home-books-art">
    <img src="/books-3d.webp" alt="" loading="lazy" />
    {[0, 1, 2].map((book) => <span className={`home-book-brand home-book-brand-${book + 1}`} key={book}>
      <span className="home-book-brand-mark"><img src="/logo-transparent.png" alt="" /></span>
      <span className="home-book-brand-name">جمعية رواء<small>للتنمية الأسرية</small></span>
    </span>)}
  </div>;
}
