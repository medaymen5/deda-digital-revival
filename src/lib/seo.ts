import { img } from "@/lib/images";
export function pageHead(title: string, description: string, image?: string) {
  const url = image ? img(image) : "";
  return { meta: [
    { title: `${title} — Maison DEDA` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} — Maison DEDA` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(url ? [{ property: "og:image", content: url }, { name: "twitter:image", content: url }] : []),
  ] };
}
