import { siteConfig } from "@/lib/site.config";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-8 font-mono text-xs text-fg-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {siteConfig.author.name}. Built in the open.
        </p>
        <div className="flex gap-5">
          <a href="/rss.xml" className="hover:text-fg">
            RSS
          </a>
          {siteConfig.links.github && (
            <a
              href={siteConfig.links.github}
              className="hover:text-fg"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
