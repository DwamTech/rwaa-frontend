export type Identity = {
  name: { ar: string | null; en: string | null };
  description: { ar: string | null; en: string | null };
  logo_url: string | null;
  favicon_url: string | null;
  source: "cms" | "fallback";
};

export type ContactLocation = { id: string; name: string; description: string | null; address: string; map_url: string };

export type Contact = {
  phones: { support_phone?: string | null; management_phone?: string | null; whatsapp?: string | null };
  social: Record<string, string | null>;
  telegram_channels?: { url: string; label: string | null }[];
  business_details: { address?: string | null; map_url?: string | null; email?: string | null };
};

export type ModuleState = {
  modules: Record<string, boolean>;
  unavailable: Record<string, string>;
};

export const rwaaName = "جمعية رواء للتنمية الأسرية";
export const rwaaLogo = "/logo-transparent.png";

export const socialChannels = [
  { label: "سناب شات", key: "snapchat", icon: "snapchat" },
  { label: "تيك توك", key: "tiktok", icon: "tiktok" },
  { label: "إنستغرام", key: "instagram", icon: "instagram" },
  { label: "إكس", key: "twitter", icon: "x" },
  { label: "يوتيوب", key: "youtube", icon: "youtube" },
] as const;

export function whatsAppUrl(phone?: string | null) {
  return phone && /^\+[1-9][0-9]{7,14}$/.test(phone) ? `https://wa.me/${phone.slice(1)}` : null;
}

export function whatsAppLink(contact?: Contact) {
  return whatsAppUrl(contact?.phones.whatsapp ?? contact?.phones.support_phone);
}
