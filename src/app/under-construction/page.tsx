import type { Metadata } from "next";
import UnderConstruction from "@/components/UnderConstruction";
import "./under-construction.css";

export const metadata: Metadata = {
  title: "الموقع تحت الإنشاء | جمعية رواء للتنمية الأسرية",
  description: "نعمل على إطلاق التجربة الرقمية الجديدة لجمعية رواء للتنمية الأسرية.",
};

export default function UnderConstructionPage() {
  return <UnderConstruction />;
}
