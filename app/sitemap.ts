import { site } from "@/data/site-config";
export default function sitemap() { return [{ url: site.url, lastModified: new Date() }]; }
