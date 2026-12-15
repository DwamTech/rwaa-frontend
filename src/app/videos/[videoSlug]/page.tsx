import { notFound } from "next/navigation";
import { videoDetail, videoList } from "@/lib/cms/content";
import { DetailLayout, VisualDetail } from "@/lib/cms/details";
import { CmsNotice } from "@/lib/cms/views";

type Props = { params: Promise<{ videoSlug: string }> };

export async function generateMetadata({ params }: Props) {
  const { videoSlug } = await params;
  const result = await videoDetail(videoSlug);
  if (result.status !== "ready") return {};
  return { title: result.data.title, description: result.data.description };
}

export default async function Page({ params }: Props) {
  const { videoSlug } = await params;
  const result = await videoDetail(videoSlug);
  if (result.status === "missing" || result.status === "disabled") notFound();
  if (result.status !== "ready") return <DetailLayout title="المرئيات"><CmsNotice state={result.status} /></DetailLayout>;
  const video = result.data;
  const relatedResult = await videoList({ sectionId: video.section_id ?? undefined, perPage: 4 });
  const related = relatedResult.status === "ready" ? relatedResult.data.data.filter(({ id }) => id !== video.id).slice(0, 3) : [];
  return <VisualDetail video={video} related={related} />;
}
