import { notFound } from "next/navigation";
import type { Metadata } from "next";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import { moduleState } from "@/lib/cms/content";
import { CmsNotice } from "@/lib/cms/views";
import JoinFlow from "@/components/JoinFlow";

const kinds = ["member", "volunteer", "careers", "track"] as const;
type Kind = (typeof kinds)[number];

const titles: Record<Kind, string> = {
  member: "طلب عضوية الجمعية العمومية",
  volunteer: "طلب التطوع",
  careers: "التوظيف",
  track: "متابعة الطلب",
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ kind: Kind }> }): Promise<Metadata> {
  const { kind } = await params;
  return { title: `${titles[kind]} | جمعية رواء للتنمية الأسرية` };
}

export default async function JoinPage({ params }: { params: Promise<{ kind: Kind }> }) {
  const { kind } = await params;
  if (!kinds.includes(kind)) notFound();
  const modules = await moduleState();
  const available = modules.status === "ready" && modules.data.modules.applications === true;
  const backendOrigin = process.env.NEXT_PUBLIC_CMS_ORIGIN ?? "";
  const localIntake = process.env.RWAA_LOCAL_JOIN_SUBMISSIONS === "1"
    && /^http:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?\/?$/.test(backendOrigin);
  const secureIntake = process.env.RWAA_SECURE_JOIN_SUBMISSIONS === "1"
    && /^https:\/\/back\.rwaa-sa\.org\/?$/.test(backendOrigin);
  return <main className="join-page"><FloatingHeader />{available ? <JoinFlow kind={kind} intakeEnabled={localIntake || secureIntake} />
    : <section className="inner-content"><div className="section-shell"><CmsNotice state={modules.status === "ready" ? "disabled" : modules.status} /></div></section>}<SiteFooter /></main>;
}
