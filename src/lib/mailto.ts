import { SITE } from "@/content/site";

/**
 * Opens the visitor's email app with a pre-written message to the Maison.
 * No database: the enquiry is sent by the visitor's own email, straight to DEDA's inbox.
 */
export function openEmail(subject: string, lines: (string | null | undefined | false)[]) {
  const body = lines.filter((l): l is string => typeof l === "string").join("\n");
  // Keep the link within the length every email app accepts.
  const safeBody = body.length > 1800 ? `${body.slice(0, 1800)}…` : body;
  window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(safeBody)}`;
}
