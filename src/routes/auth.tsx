import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { LangProvider, useLang } from "@/i18n/LangProvider";
import { LANGS } from "@/i18n/translations";
import { visitorContent } from "@/i18n/visitors";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Owner sign-in — Bobur's portfolio" },
      { name: "description", content: "Secure sign-in for Bobur’s private visitor check-in list." },
      { property: "og:title", content: "Owner sign-in — Bobur's portfolio" },
      { property: "og:description", content: "Secure sign-in for Bobur’s private visitor check-in list." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function GoogleLogo() {
  return (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="size-[18px]">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

function AuthContent() {
  const { lang, setLang } = useLang();
  const v = visitorContent[lang];
  const navigate = useNavigate();
  const [busy, setBusy] = useState<"google" | "lovable" | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/visitors", replace: true });
    });
  }, [navigate]);

  async function signIn(provider: "google" | "lovable") {
    setBusy(provider);
    setFailed(false);
    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: `${window.location.origin}/auth`,
    });
    if (result.error) {
      console.error("Sign-in failed", result.error);
      setBusy(null);
      setFailed(true);
      return;
    }
    if (result.redirected) return;
    await navigate({ to: "/visitors", replace: true });
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-background px-6 py-16">
      <div aria-hidden className="hero-glow absolute inset-0 -z-10" />
      <div className="absolute right-6 top-6 flex rounded-full border border-border bg-card p-1">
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
      <section className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-2xl">
        <p className="font-display text-2xl font-bold text-highlight">bobur.</p>
        <h1 className="mt-6 text-3xl font-semibold">{v.authTitle}</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{v.authBody}</p>
        <div className="mt-8 space-y-3">
          <Button
            type="button"
            variant="outline"
            disabled={busy !== null}
            onClick={() => void signIn("google")}
            className="h-12 w-full border-google-border bg-google text-google-foreground hover:bg-google/90"
          >
            <GoogleLogo />
            {v.continueGoogle}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={busy !== null}
            onClick={() => void signIn("lovable")}
            className="h-12 w-full bg-transparent"
          >
            <LovableMark className="size-[18px]" />
            {v.continueLovable}
          </Button>
        </div>
        {failed && <p className="mt-4 text-sm text-destructive" role="alert">{v.authError}</p>}
        <p className="mt-6 text-xs text-muted-foreground">{v.onlyOwner}</p>
      </section>
    </main>
  );
}

function AuthPage() {
  return (
    <LangProvider>
      <AuthContent />
    </LangProvider>
  );
}
