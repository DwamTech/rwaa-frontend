export type BookItem = {
  slug: string;
  number: number;
  title: string;
  cover: string | null;
  file: string | null;
};

// Put each cover image in public/book-covers and set cover to its public URL.
// Example: cover: "/book-covers/edition-1.webp". Keep null for the default cover.
// Add each approved PDF path to file when the book is published.
export const books: BookItem[] = [
  { slug: "edition-1", number: 1, title: "إصدار رواء الأول", cover: null, file: null },
  { slug: "edition-2", number: 2, title: "إصدار رواء الثاني", cover: null, file: null },
  { slug: "edition-3", number: 3, title: "إصدار رواء الثالث", cover: null, file: null },
  { slug: "edition-4", number: 4, title: "إصدار رواء الرابع", cover: null, file: null },
  { slug: "edition-5", number: 5, title: "إصدار رواء الخامس", cover: null, file: null },
  { slug: "edition-6", number: 6, title: "إصدار رواء السادس", cover: null, file: null },
  { slug: "family-reading", number: 7, title: "القراءة تجمع الأسرة", cover: "/book-covers/family-reading.webp", file: null },
];
