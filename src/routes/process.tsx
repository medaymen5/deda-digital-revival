import { createFileRoute, redirect } from "@tanstack/react-router";

// Process now lives in the Savoir-faire section of Artisans & Savoir-faire (final brief, section 3.3).
export const Route = createFileRoute("/process")({
  beforeLoad: () => {
    throw redirect({ to: "/artisans", hash: "savoir-faire", statusCode: 301 });
  },
});
