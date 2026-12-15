import type { Metadata } from "next";
import { sectionDetail } from "@/lib/cms/content";
import { SectionDetail } from "@/lib/cms/details";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug: slug } = await params;
  const state = await sectionDetail("publications", slug);
  return state.status === "ready" ? { title: state.data.data.title } : {};
}

export default async function Page({ params }: Props) {
  const { slug: slug } = await params;
  return <SectionDetail slug={slug} kind="publications" />;
}
