import { cmsMedia } from "@/lib/cms/api";
import type { News } from "@/lib/cms/content";
import { rwaaLogo } from "@/lib/cms/site";

export default function NewsCards({
  items,
  heading: Heading = "h3",
}: {
  items: News[];
  heading?: "h2" | "h3";
}) {
  return (
    <div className="news-cards">
      {items.map((item) => {
        const cover = cmsMedia(item.featured_image_url);

        return (
          <a
            className="news-card"
            href={`/news/${encodeURIComponent(item.slug)}/`}
            key={item.slug}
            aria-label={`قراءة الخبر: ${item.title}`}
          >
            <div className="news-card-media" aria-hidden="true">
              <img
                className={cover ? "news-card-photo" : "news-card-mark"}
                src={cover ?? rwaaLogo}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="news-card-copy">
              {(item.category || item.date_label) && (
                <div className="news-card-meta">
                  {item.category && <span>{item.category}</span>}
                  {item.date_label && <time dateTime={item.date_label} dir="ltr">{item.date_label}</time>}
                </div>
              )}
              <Heading>{item.title}</Heading>
              <span className="news-card-open">قراءة الخبر <span aria-hidden="true">←</span></span>
            </div>
          </a>
        );
      })}
    </div>
  );
}
