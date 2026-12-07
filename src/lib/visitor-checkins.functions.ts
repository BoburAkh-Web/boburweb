import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const listVisitorCheckins = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isOwner, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });

    if (roleError) throw roleError;
    if (!isOwner) throw new Error("Owner access only");

    const { data, count, error } = await context.supabase
      .from("visitor_checkins")
      .select("id, visitor_name, language, created_at", { count: "exact" })
      .order("created_at", { ascending: false })
      .limit(200);

    if (error) throw error;
    return { rows: data ?? [], total: count ?? 0 };
  });

export const visitorCheckinsQueryOptions = queryOptions({
  queryKey: ["visitor-checkins"],
  queryFn: () => listVisitorCheckins(),
  staleTime: 30_000,
});
