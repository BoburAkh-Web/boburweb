import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, LogOut, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { LangProvider, useLang } from "@/i18n/LangProvider";
import { LANGS } from "@/i18n/translations";
import { visitorContent } from "@/i18n/visitors";
import { visitorCheckinsQueryOptions } from "@/lib/visitor-checkins.functions";

export const Route = createFileRoute("/_authenticated/visitors")({
  head: () => ({
    meta: [
      { title: "Visitor check-ins — Bobur's portfolio" },
      { name: "description", content: "Bobur’s private list of names shared through the portfolio check-in form." },
      { property: "og:title", content: "Visitor check-ins — Bobur's portfolio" },
      { property: "og:description", content: "Bobur’s private list of names shared through the portfolio check-in form." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(visitorCheckinsQueryOptions),
  component: VisitorsPage,
});

function VisitorsContent() {
  const { lang, setLang } = useLang();
  const v = visitorContent[lang];
  const navigate = useNavigate();
  const { queryClient } = Route.useRouteContext();
  const { data } = useSuspenseQuery(visitorCheckinsQueryOptions);
  const locale = lang === "ru" ? "ru-RU" : lang === "uz" ? "uz-UZ" : "en-US";

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }

  return (
    <main className="min-h-screen bg-background px-6 py-10 text-foreground">
      <div className="mx-auto max-w-4xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Button asChild variant="ghost" className="pl-0">
            <Link to="/"><ArrowLeft /> {v.backHome}</Link>
          </Button>
          <div className="flex items-center gap-2">
            <div className="flex rounded-full border border-border bg-card p-1">
              {LANGS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setLang(item)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${lang === item ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
                >
                  {item.toUpperCase()}
                </button>
              ))}
            </div>
            <Button variant="outline" onClick={() => void handleSignOut()} className="bg-transparent">
              <LogOut /> {v.signOut}
            </Button>
          </div>
        </header>

        <section className="mt-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-highlight">{v.ownerLink}</p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{v.dashboardTitle}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">{v.dashboardBody}</p>
        </section>

        <section className="mt-8 flex items-center gap-4 rounded-2xl border border-border bg-card p-6">
          <span className="grid size-12 place-items-center rounded-xl bg-lime-soft text-highlight"><Users /></span>
          <div>
            <p className="font-display text-3xl font-bold text-highlight">{data.total}</p>
            <p className="text-sm text-muted-foreground">{v.totalNames}</p>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold">{v.recentNames}</h2>
          {data.rows.length === 0 ? (
            <p className="mt-5 rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">{v.empty}</p>
          ) : (
            <ul className="mt-5 divide-y divide-border rounded-2xl border border-border bg-card px-6">
              {data.rows.map((row) => (
                <li key={row.id} className="flex flex-wrap items-center justify-between gap-2 py-4">
                  <div>
                    <p className="font-medium">{row.visitor_name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {v.languageLabel}: {row.language.toUpperCase()}
                    </p>
                  </div>
                  <time dateTime={row.created_at} className="text-sm text-muted-foreground">
                    {new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(new Date(row.created_at))}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

function VisitorsPage() {
  return (
    <LangProvider>
      <VisitorsContent />
    </LangProvider>
  );
}

