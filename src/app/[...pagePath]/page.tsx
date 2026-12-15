import { notFound } from "next/navigation";
import { publicPage } from "@/lib/cms/content";
import { DetailLayout } from "@/lib/cms/details";
import { CmsNotice, PublishedContent } from "@/lib/cms/views";

type Props = { params: Promise<{ pagePath: string[] }> };
const load = async ({ params }: Props) => publicPage("/" + (await params).pagePath.join("/"));
export async function generateMetadata(props: Props) {
  const result = await load(props);
  if (result.status !== "ready") return {};
  const page = result.data.data;
  return { title: page.seo?.title ?? page.title, description: page.seo?.description };
}
export default async function Page(props: Props) {
  const result = await load(props);
  if (result.status === "missing" || result.status === "disabled") notFound();
  if (result.status !== "ready") return <DetailLayout title="المحتوى"><CmsNotice state={result.status} /></DetailLayout>;
  return <DetailLayout title={result.data.data.title}><PublishedContent page={result.data.data} /></DetailLayout>;
}
