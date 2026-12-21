import { CmsError, cmsRequest } from "./api";

export type SurveyDefinition = {
  title: string;
  options: Record<string, Record<string, string>>;
  labels: Record<string, string>;
  ratings: Record<string, string>;
  comments: Record<string, string>;
  text_limit: number;
};

export async function surveyDefinition(): Promise<SurveyDefinition | null> {
  try {
    return await cmsRequest<SurveyDefinition>(
      "/api/public/beneficiary-surveys/definition",
    );
  } catch (error) {
    if (error instanceof CmsError && error.status === 404) return null;
    throw error;
  }
}
