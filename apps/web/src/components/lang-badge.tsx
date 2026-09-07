import type { PostLang } from "@/lib/posts";

const labels: Record<PostLang, string> = {
  en: "EN",
  sr: "SR",
};

/**
 * Only rendered for non-English posts — English is the assumed default
 * for this site's audience, so flagging it everywhere would just be
 * noise. Serbian posts get a visible heads-up before the click.
 */
export function LangBadge({ lang }: { lang: PostLang }) {
  if (lang === "en") return null;
  return (
    <span className="border border-fg-faint px-1.5 py-0.5 text-fg-muted">
      {labels[lang]}
    </span>
  );
}
