import type { Metadata } from "next";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import JoinFlow from "@/components/JoinFlow";

const kinds = ["member", "volunteer", "careers", "track"] as const;
type Kind = (typeof kinds)[number];

const titles: Record<Kind, string> = {
  member: "انضم كعضو",
  volunteer: "انضم كمتطوع",
  careers: "التوظيف",
  track: "متابعة الطلب",
};

export const dynamicParams = false;
export function generateStaticParams() { return kinds.map((kind) => ({ kind })); }

export async function generateMetadata({ params }: { params: Promise<{ kind: Kind }> }): Promise<Metadata> {
  const { kind } = await params;
  return { title: `${titles[kind]} | جمعية رواء للتنمية الأسرية` };
}

export default async function JoinPage({ params }: { params: Promise<{ kind: Kind }> }) {
  const { kind } = await params;
  return <main className="join-page"><FloatingHeader /><JoinFlow kind={kind} /><SiteFooter /></main>;
}
