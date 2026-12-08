export const seaCategories = {
  women: "女香",
  men: "男香",
  unisex: "中性香",
  perfumery: "香水香精",
  "personal-care": "个人护理",
  "home-care": "家居护理",
  materials: "香精原料",
};
export const seaApplications = {
  perfumery: "香水",
  "personal-care": "个人护理",
  "home-care": "家居护理",
  "fabric-care": "织物护理",
};
export const seaLocales = ["en", "ms", "vi"] as const;
export type SeaLocale = typeof seaLocales[number];
export type SeaCopy = Record<SeaLocale, { name: string; description: string; seoDescription: string }>;
export type SeaContact = { name: string; email: string; phone: string; whatsapp: string };

export type SeaPublication = {
  id: string;
  sku: string;
  sourceSlug: string;
  sourceDigest: string;
  categoryId: keyof typeof seaCategories;
  applicationId: keyof typeof seaApplications;
  copy: SeaCopy;
  contact: SeaContact;
  images: string[];
  revision: string;
  updatedAt: string;
};
