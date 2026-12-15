import type { Metadata } from "next";
import { activityDetail } from "@/lib/cms/content";
import { EditorialDetail } from "@/lib/cms/details";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug: slug } = await params;
  const state = await activityDetail(slug);
  return state.status === "ready" ? { title: state.data.data.title } : {};
}

export default async function Page({ params }: Props) {
  const { slug: slug } = await params;
  return <EditorialDetail slug={slug} activity />;
}
