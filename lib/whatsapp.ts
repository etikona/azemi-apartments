import { site } from "@/data/site-config";
export const waLink = (text?: string) => (text ? `${site.whatsapp}?text=${encodeURIComponent(text)}` : site.whatsapp);
export const propertyMsg = (n: string) => `Përshëndetje Azemi Apartments, jam i interesuar për ${n}. A mund të më jepni më shumë detaje?`;
