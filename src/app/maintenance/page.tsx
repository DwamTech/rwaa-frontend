import UnderConstruction from "@/components/UnderConstruction";
import "../under-construction/under-construction.css";

export const metadata = {
  title: "الموقع مغلق مؤقتًا",
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  return <UnderConstruction maintenance />;
}
