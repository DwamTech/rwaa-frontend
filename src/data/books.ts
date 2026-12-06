export type BookItem = {
  slug: string;
  number: 1 | 2 | 3 | 4 | 5 | 6;
  title: string;
  file: string | null;
};

// Add each approved PDF path here when the book is published.
export const books: BookItem[] = [
  { slug: "edition-1", number: 1, title: "إصدار رواء الأول", file: null },
  { slug: "edition-2", number: 2, title: "إصدار رواء الثاني", file: null },
  { slug: "edition-3", number: 3, title: "إصدار رواء الثالث", file: null },
  { slug: "edition-4", number: 4, title: "إصدار رواء الرابع", file: null },
  { slug: "edition-5", number: 5, title: "إصدار رواء الخامس", file: null },
  { slug: "edition-6", number: 6, title: "إصدار رواء السادس", file: null },
];
