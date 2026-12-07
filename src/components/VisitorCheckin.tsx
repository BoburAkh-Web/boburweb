import { useState, type FormEvent } from "react";
import { Check, Send } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/i18n/LangProvider";
import { visitorContent } from "@/i18n/visitors";
import { normalizeVisitorName } from "@/lib/visitor-name";

export function VisitorCheckin() {
  const { lang } = useLang();
  const v = visitorContent[lang];
  const [name, setName] = useState("");
  const [savedName, setSavedName] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const visitorName = normalizeVisitorName(name);
    if (!visitorName) {
      toast.error(v.error);
      return;
    }

    setBusy(true);
    const { error } = await supabase.from("visitor_checkins").insert({ visitor_name: visitorName, language: lang });
    setBusy(false);

    if (error) {
      console.error("Visitor check-in failed", error);
      toast.error(v.error);
      return;
    }

    setSavedName(visitorName);
    setName("");
    toast.success(v.success(visitorName));
  }

  return (
    <section id="check-in" className="mx-auto max-w-5xl px-6 pb-28">
      <div className="card-glow rounded-2xl border border-border bg-card p-6 sm:p-8">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-highlight">{v.checkinEyebrow}</p>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">{v.checkinTitle}</h2>
            <p className="mt-3 text-sm text-muted-foreground">{v.checkinBody}</p>
            <p className="mt-2 text-xs text-muted-foreground">{v.privacy}</p>
          </div>
          {savedName ? (
            <div className="flex min-h-24 items-center gap-3 rounded-xl bg-lime-soft p-5 text-highlight" role="status">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <Check className="size-5" />
              </span>
              <p className="font-medium">{v.success(savedName)}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
              <Input
                name="visitor_name"
                aria-label={v.namePlaceholder}
                placeholder={v.namePlaceholder}
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                minLength={2}
                maxLength={60}
                autoComplete="name"
                className="h-11 focus-visible:border-highlight focus-visible:ring-2 focus-visible:ring-highlight/25"
              />
              <Button type="submit" size="lg" disabled={busy} className="h-11 shrink-0 rounded-full">
                {busy ? v.checkingIn : v.checkinButton} <Send />
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
