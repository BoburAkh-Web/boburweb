import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const migration = readFileSync(
  `${process.cwd()}/drizzle/migrations/0000_add_visitor_checkins_and_owner_access.sql`,
  "utf8",
);

describe("visitor check-in access", () => {
  it("lets visitors submit names but never read the list publicly", () => {
    expect(migration).toContain("ON public.visitor_checkins FOR INSERT TO anon, authenticated");
    expect(migration).not.toMatch(/FOR SELECT TO (?:public|anon)/);
  });

  it("allows list reads only for a signed-in owner with the admin role", () => {
    expect(migration).toContain("ON public.visitor_checkins FOR SELECT TO authenticated");
    expect(migration).toContain("public.has_role((select auth.uid()), 'admin')");
  });
});
