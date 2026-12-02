export type NewsItem = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  date: string;
  publishedAt: string;
  summary: string;
  paragraphs: string[];
  fatherImage: string;
  storyImage: string;
  sourceName: string;
  sourceUrl: string;
};

export const newsItems: NewsItem[] = [
  {
    slug: "ayama-visit",
    title: "رواء تزور جمعية أيامى لتبادل الخبرات وتعزيز التعاون",
    shortTitle: "رواء تزور أيامى لتبادل الخبرات",
    category: "زيارات وشراكات",
    date: "11 أكتوبر 2026",
    publishedAt: "2026-10-11",
    summary: "زيارة للاطلاع على تجربة جمعية أيامى ومناقشة فرص تبادل الخبرات في العمل غير الربحي.",
    paragraphs: [
      "استقبلت جمعية أيامى لرعاية وتمكين الأرامل والمطلقات ممثلين عن جمعية رواء للتنمية الأسرية بمكة المكرمة، في زيارة للاطلاع على تجربة أيامى ومبادراتها في الرعاية والتمكين.",
      "تبادل الجانبان الخبرات والتجارب، وناقشا سبل التعاون والتكامل بين الجمعيات بما يخدم تطوير العمل المؤسسي والخدمات المقدمة للمستفيدين.",
    ],
    fatherImage: "/news-father-1.webp",
    storyImage: "/family-together.webp",
    sourceName: "جمعية أيامى",
    sourceUrl: "https://www.ayama.org.sa/news/%D8%AE%D8%A8%D8%B1%D8%A7%D8%AA-%D8%AA%D8%AA%D8%A8%D8%A7%D8%AF%D9%84-%D9%88%D8%A3%D8%AB%D8%B1-%D9%8A%D8%AA%D8%B3%D8%B9/",
  },
  {
    slug: "expertise-partnership",
    title: "شراكة بين رواء ومركز خبرة لتطوير خطط الجمعية",
    shortTitle: "شراكة مع مركز خبرة لتطوير الخطط",
    category: "تطوير مؤسسي",
    date: "أبريل 2025",
    publishedAt: "2025-04-01",
    summary: "تعاون لبناء خطة استراتيجية وتشغيلية لجمعية رواء خلال السنوات الثلاث المقبلة.",
    paragraphs: [
      "أوردت نشرة «حراك» الصادرة عن مركز بيت الخبرة للبحوث والدراسات الاجتماعية الأهلي خبر شراكة مع جمعية رواء للتنمية الأسرية بمكة المكرمة، لبناء خطتها الاستراتيجية والتشغيلية للسنوات الثلاث القادمة.",
      "بحسب النشرة، اعتمد العمل على مراحل تطويرية ومخرجات مدروسة، وتضمن ورش عمل تفاعلية لدعم الكفاءة المؤسسية ودور الجمعية التنموي.",
    ],
    fatherImage: "/news-father-2.webp",
    storyImage: "/about-family-room.webp",
    sourceName: "مركز بيت الخبرة — نشرة حراك، أبريل 2025، ص 8",
    sourceUrl: "https://www.hess.sa/ckfinder/userfiles/files/%D9%86%D8%B4%D8%B1%D8%A9%20%D8%AE%D8%A8%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B1%D9%82%D9%85%D9%8A%D8%A9%20%D8%A7%D9%84%D8%B9%D8%AF%D8%AF%20%D8%A7%D9%84%D8%B1%D8%A7%D8%A8%D8%B9.pdf#page=8",
  },
  {
    slug: "ahsa-family-visit",
    title: "رواء تطّلع على التجارب الأسرية في الأحساء",
    shortTitle: "رواء تطّلع على تجارب أسرية الأحساء",
    category: "تبادل خبرات",
    date: "18 نوفمبر 2026",
    publishedAt: "2026-11-18",
    summary: "زيارة لجمعية التنمية الأسرية بالأحساء لتبادل الخبرات في البرامج الأسرية.",
    paragraphs: [
      "استقبلت جمعية التنمية الأسرية بالأحساء «أسرية» وفدًا من جمعية رواء للتنمية الأسرية بمكة المكرمة.",
      "جاءت الزيارة لتبادل الخبرات والاطلاع على التجارب النوعية في البرامج الأسرية، وتعزيز التكامل بين الجمعيات لخدمة الأسرة.",
    ],
    fatherImage: "/news-father-3.webp",
    storyImage: "/vision-family-reading-covered.webp",
    sourceName: "جمعية التنمية الأسرية بالأحساء «أسرية»",
    sourceUrl: "https://www.osarya.org.sa/%D8%A7%D8%B3%D8%AA%D9%82%D8%A8%D9%84%D8%AA-%D8%AC%D9%85%D8%B9%D9%8A%D8%A9-%D8%A7%D9%84%D8%AA%D9%86%D9%85%D9%8A%D8%A9-%D8%A7%D9%84%D8%A3%D8%B3%D8%B1%D9%8A%D8%A9-%D8%A8%D8%A7%D9%84%D8%A3%D8%AD%D8%B3/",
  },
];
