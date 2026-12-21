import { notFound } from "next/navigation";
import { DetailLayout } from "@/lib/cms/details";
import { surveyDefinition } from "@/lib/cms/beneficiary-survey";
import SurveyForm from "./survey-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "استبانة رضا المستفيدين عن أكاديمية رواء" };

export default async function SurveyPage() {
  const definition = await surveyDefinition();
  if (!definition) notFound();

  return (
    <DetailLayout
      title={definition.title}
      description="نود التعرّف على آرائكم وتجربتكم للمساعدة في تحسين البرامج والأنشطة التي نقدّمها مستقبلًا."
    >
      <SurveyForm definition={definition} />
    </DetailLayout>
  );
}
