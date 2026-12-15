import { describe, expect, it } from "vitest";
import { openEmail } from "@/lib/mailto";

describe("openEmail", () => {
  it("builds a mailto link to the Maison with subject and body, skipping empty lines", () => {
    let href = "";
    const original = window.location;
    // @ts-expect-error test stub
    delete window.location;
    // @ts-expect-error test stub
    window.location = { set href(v: string) { href = v; } };
    openEmail("DEDA Bridal Enquiry", ["Full name: Amira", null, false, "Looking for: Wedding dress, Multiple bridal looks"]);
    // @ts-expect-error restore
    window.location = original;
    expect(href.startsWith("mailto:maisondeda@gmail.com?subject=DEDA%20Bridal%20Enquiry&body=")).toBe(true);
    expect(decodeURIComponent(href.split("body=")[1] ?? "")).toBe("Full name: Amira\nLooking for: Wedding dress, Multiple bridal looks");
  });
});
