export type ApplicationKind = "member" | "volunteer" | "careers";

type Choice = readonly [value: string, label: string];
type Field = {
  name: string;
  label: string;
  type?: "text" | "tel" | "date" | "password" | "email" | "textarea" | "file";
  choices?: readonly Choice[];
  optional?: boolean;
  maxLength?: number;
  autoComplete?: string;
  accept?: string;
};
type Step = { title: string; fields: Field[] };

const images = ".jpg,.jpeg,.png,.webp";
const qualifications = ".pdf," + images;
const cv = ".pdf,.doc,.docx";

const personal: Step = {
  title: "المعلومات الشخصية",
  fields: [
    { name: "full_name", label: "الاسم الكامل", autoComplete: "name", maxLength: 255 },
    { name: "national_id", label: "رقم الهوية", maxLength: 10 },
    { name: "birth_date", label: "تاريخ الميلاد", type: "date" },
    { name: "gender", label: "الجنس", choices: [["female", "أنثى"], ["male", "ذكر"]] },
  ],
};
const nationality: Field = { name: "nationality", label: "الجنسية", maxLength: 100 };
const phone: Field = { name: "phone", label: "رقم الجوال", type: "tel", autoComplete: "tel", maxLength: 30 };
const email: Field = { name: "email", label: "البريد الإلكتروني", type: "email", autoComplete: "email", maxLength: 255 };
const city: Field = { name: "city", label: "المدينة", maxLength: 100 };
const governorate: Field = { name: "governorate", label: "المحافظة", maxLength: 100 };
const contact: Step = { title: "بيانات التواصل", fields: [phone, email, city, governorate] };
const account: Step = {
  title: "بيانات الحساب المطلوبة للطلب",
  fields: [
    { name: "account_username", label: "اسم المستخدم", autoComplete: "username", maxLength: 50 },
    { name: "password", label: "كلمة المرور", type: "password", autoComplete: "new-password", maxLength: 64 },
    { name: "password_confirmation", label: "تأكيد كلمة المرور", type: "password", autoComplete: "new-password", maxLength: 64 },
  ],
};
const education: Step = {
  title: "البيانات التعليمية",
  fields: [
    { name: "education_level", label: "المؤهل العلمي", choices: [
      ["ثانوي", "ثانوي"], ["دبلوم", "دبلوم"], ["بكالوريوس", "بكالوريوس"], ["ماجستير", "ماجستير"], ["دكتوراه", "دكتوراه"], ["أخرى", "أخرى"],
    ] },
    { name: "specialization", label: "التخصص", maxLength: 255 },
  ],
};
const photo: Field = { name: "personal_photo", label: "الصورة الشخصية", type: "file", accept: images };
const identity: Field = { name: "identity_image", label: "صورة الهوية", type: "file", accept: images };
const review = (fields: Field[]): Step => ({ title: "المرفقات والمراجعة", fields });

export const applications: Record<ApplicationKind, { path: `/api/${string}`; steps: Step[] }> = {
  member: {
    path: "/api/public/membership-applications",
    steps: [
      personal, contact, account, education,
      { title: "بيانات العضوية", fields: [
        { name: "membership_type", label: "نوع العضوية", choices: [
          ["active", "عضوية عاملة"], ["affiliate", "عضوية انتساب"], ["honorary", "عضوية فخرية"], ["distinguished", "عضوية شرفية"],
        ] },
        { name: "employer", label: "جهة العمل", optional: true, maxLength: 255 },
      ] },
      review([
        { name: "qualification_file", label: "ملف المؤهل", type: "file", accept: qualifications },
        { name: "cv", label: "السيرة الذاتية", type: "file", accept: cv },
        identity, photo,
      ]),
    ],
  },
  volunteer: {
    path: "/api/public/volunteer-applications",
    steps: [
      personal,
      { title: "بيانات التواصل", fields: [phone, email, { ...phone, name: "emergency_phone", label: "رقم جوال الطوارئ", autoComplete: undefined }] },
      account,
      { title: "معلومات إضافية", fields: [
        nationality,
        { name: "social_status", label: "الحالة الاجتماعية", choices: [
          ["أعزب", "دون زواج سابق"], ["متزوج", "زواج قائم"], ["مطلق", "طلاق"], ["أرمل", "ترمّل"],
        ] },
        { name: "blood_type", label: "فصيلة الدم", choices: [
          ["A+", "A+"], ["A-", "A-"], ["B+", "B+"], ["B-", "B-"], ["AB+", "AB+"], ["AB-", "AB-"], ["O+", "O+"], ["O-", "O-"],
        ] },
      ] },
      { title: "بيانات الموقع", fields: [{ name: "region", label: "المنطقة", maxLength: 100 }, city] },
      review([identity, photo]),
    ],
  },
  careers: {
    path: "/api/public/job-applications",
    steps: [
      { ...personal, fields: [...personal.fields, nationality] },
      contact, account, education,
      { title: "البيانات الوظيفية", fields: [
        { name: "years_of_experience", label: "سنوات الخبرة", maxLength: 50 },
        { name: "current_employer", label: "جهة العمل الحالية", optional: true, maxLength: 255 },
        { name: "desired_job_title", label: "الوظيفة المطلوبة", maxLength: 255 },
        { name: "why_join", label: "سبب الرغبة في الانضمام", type: "textarea", maxLength: 2000 },
      ] },
      review([
        { name: "cv", label: "السيرة الذاتية", type: "file", accept: cv, optional: true },
        { name: "national_id_image", label: "صورة الهوية", type: "file", accept: images, optional: true },
        { name: "latest_qualification_file", label: "آخر مؤهل علمي", type: "file", accept: qualifications, optional: true },
        photo,
      ]),
    ],
  },
};

const megabyte = 1024 * 1024;
export const uploadLimit = 2 * megabyte;
export const totalUploadLimit = 7 * megabyte;
type Values = Record<string, string | File>;

export function applicationFieldError(field: Field, values: Values): string {
  const value = values[field.name];
  const text = typeof value === "string" ? value.trim() : "";
  if (field.type === "file") {
    if (!(value instanceof File)) return field.optional ? "" : "يُرجى إرفاق الملف المطلوب.";
    if (value.size === 0) return "الملف فارغ.";
    if (value.size > uploadLimit) return "الحد الأقصى للملف الواحد 2 ميجابايت.";
    const extension = value.name.slice(value.name.lastIndexOf(".")).toLowerCase();
    return field.accept?.split(",").includes(extension) ? "" : "يُرجى اختيار ملف بالصيغة الموضّحة.";
  }
  if (!text) return field.optional ? "" : "هذا الحقل مطلوب.";
  if (field.name === "national_id" && !/^\d{10}$/.test(text)) return "رقم الهوية يجب أن يتكوّن من 10 أرقام.";
  if (field.type === "tel" && !/^\+?\d+$/.test(text)) return "يُرجى إدخال الأرقام، ويمكن وضع رمز + في البداية فقط.";
  if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return "يُرجى إدخال بريد إلكتروني صحيح.";
  if (field.name === "account_username" && !/^[A-Za-z0-9._-]{4,50}$/.test(text)) return "يجب أن يتكوّن اسم المستخدم من 4 إلى 50 خانة من الحروف الإنجليزية أو الأرقام أو النقطة أو الشرطة أو الشرطة السفلية.";
  if (field.name === "password" && (text.length < 8 || !/\p{L}/u.test(text) || !/\p{N}/u.test(text))) return "يجب أن تتكوّن كلمة المرور من 8 خانات على الأقل، وأن تتضمن حرفًا ورقمًا.";
  if (field.name === "password_confirmation" && value !== values.password) return "تأكيد كلمة المرور غير مطابق.";
  return "";
}
