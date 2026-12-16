export const fields: Record<string, string[]> = {
  demo: [
    "name",
    "company",
    "email",
    "phone",
    "business",
    "current",
    "needs",
    "message",
  ],
  contact: ["name", "company", "email", "inquiry", "message"],
  partners: ["company", "website", "name", "email", "partnership", "message"],
  newsletter: ["email"],
};
export const labels: Record<string, string[]> = {
  name: ["Ad soyad", "Full name"],
  company: ["Şirket", "Company"],
  email: ["İş e-postası", "Work email"],
  phone: ["Telefon (isteğe bağlı)", "Phone (optional)"],
  business: ["İşletme türü", "Business type"],
  current: ["Mevcut platform (isteğe bağlı)", "Current platform (optional)"],
  needs: ["İş ihtiyaçları", "Business requirements"],
  message: ["Mesaj", "Message"],
  inquiry: ["Talep türü", "Inquiry type"],
  website: ["Web sitesi", "Website"],
  partnership: ["İş ortaklığı türü", "Partnership type"],
};
export function validate(kind: string, body: Record<string, unknown>) {
  if (!Object.hasOwn(fields, kind) || body.trap || body.consent !== true)
    return null;
  const data: Record<string, string> = {};
  for (const k of fields[kind]) {
    const s = body[k];
    if (
      typeof s !== "string" ||
      s.length > 1200 ||
      /[<>\x00-\x08\x0b-\x1f]/.test(s.replaceAll("\r", "")) ||
      (!s.trim() && !["phone", "current"].includes(k))
    )
      return null;
    data[k] = s.trim();
  }
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
    (data.phone && !/^[+\d ()-]{7,24}$/.test(data.phone))
  )
    return null;
  if (data.website) {
    try {
      if (new URL(data.website).protocol !== "https:") return null;
    } catch {
      return null;
    }
  }
  return data;
}
