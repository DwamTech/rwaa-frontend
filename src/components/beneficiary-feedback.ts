import { CmsError, cmsRequest } from "@/lib/cms/api";

export const feedbackCategories = {
  suggestion: ["جودة الخدمة", "البرامج والأنشطة", "التواصل والمتابعة", "الموقع الإلكتروني", "أخرى"],
  complaint: ["تأخر في الرد", "جودة الخدمة", "سلوك الموظفين", "مشكلة تقنية", "أخرى"],
} as const;

export type FeedbackKind = keyof typeof feedbackCategories;
export type FeedbackField = "name" | "email" | "phone" | "category" | "message";
export type FeedbackErrors = Partial<Record<FeedbackField, string>>;
const digits = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹";

export function validateFeedback(form: FormData, kind: FeedbackKind, validEmail: boolean) {
  const value = (key: FeedbackField) => String(form.get(key) ?? "").trim();
  const fields = {
    name: value("name"),
    email: value("email"),
    phone: value("phone").replace(/[٠-٩۰-۹]/g, (digit) => String(digits.indexOf(digit) % 10)).replace(/[\s()-]/g, ""),
    category: value("category"),
    message: value("message"),
  };
  const errors: FeedbackErrors = {};
  if (!fields.name || fields.name.length > 255) errors.name = "يُرجى إدخال الاسم بما لا يزيد على 255 حرفًا.";
  if (!fields.email || fields.email.length > 255 || !validEmail) errors.email = "يُرجى إدخال بريد إلكتروني صحيح.";
  if (kind === "complaint" && (!/^\+?\d{7,15}$/.test(fields.phone) || value("phone").length > 50)) {
    errors.phone = "يُرجى إدخال رقم جوال صحيح، مثل 0501234567 أو ‎+966501234567.";
  }
  const categories: readonly string[] = feedbackCategories[kind];
  if (!categories.includes(fields.category)) errors.category = kind === "suggestion" ? "يُرجى اختيار مجال الاقتراح." : "يُرجى اختيار نوع الشكوى.";
  if (!fields.message || fields.message.length > 10000) errors.message = "يُرجى إدخال التفاصيل بما لا يزيد على 10,000 حرف.";

  return { fields, errors };
}

export async function sendFeedback(values: Record<string, string>): Promise<string> {
  const body = new FormData();
  Object.entries(values).forEach(([key, value]) => { if (value) body.set(key, value); });
  const result = await cmsRequest<{ request_number?: unknown }>("/api/public/feedback-submissions", { body });
  if (typeof result?.request_number !== "string" || !/^FBK-[A-Za-z0-9-]+$/.test(result.request_number)) {
    throw new Error("Missing feedback reference");
  }
  return result.request_number;
}

export function feedbackError(error: unknown) {
  if (error instanceof CmsError) {
    if (error.status === 403 || error.status === 404) return "استقبال الملاحظات متوقف حاليًا.";
    if (error.status === 429) return "تم الإرسال أكثر من مرة خلال وقت قصير. يُرجى إعادة المحاولة بعد قليل.";
    if (error.status === 422) return "يُرجى مراجعة البيانات وإعادة الإرسال.";
  }
  return "تعذّر تأكيد الاستلام. يُرجى التحقق من الاتصال وإعادة المحاولة.";
}
