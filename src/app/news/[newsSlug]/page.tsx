import type { Metadata } from "next";
import { newsDetail } from "@/lib/cms/content";
import { EditorialDetail } from "@/lib/cms/details";

type Props = { params: Promise<{ newsSlug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { newsSlug: slug } = await params;
  const state = await newsDetail(slug);
  return state.status === "ready" ? { title: state.data.data.title } : {};
}

export default async function Page({ params }: Props) {
  const { newsSlug: slug } = await params;
  return <EditorialDetail slug={slug} />;
}
