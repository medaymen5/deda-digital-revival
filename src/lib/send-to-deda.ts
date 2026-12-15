import { toast } from "sonner";

import { SITE } from "@/content/site";

/** Copies a request summary and opens DEDA's Instagram so the client can send it. */
export async function sendToDeda(summary: string, title: string) {
  try {
    await navigator.clipboard.writeText(summary);
    toast.success(title, { description: "Paste it in your Instagram message to DEDA." });
  } catch {
    toast(title, { description: summary });
  }
  window.open(SITE.instagram, "_blank", "noopener");
}
