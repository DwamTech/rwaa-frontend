export type ActivitySection = { id: number; name: string; slug: string };

export function activityCategory(section: ActivitySection) {
  return section.slug || section.name;
}

export function programsCatalogueHref(category?: string) {
  const query = category ? `?${new URLSearchParams({ category })}` : "";
  return `/programs/${query}#programs-list`;
}
