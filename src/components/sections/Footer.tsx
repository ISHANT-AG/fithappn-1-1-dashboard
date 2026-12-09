import { site } from "@/content/site";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="on-dark pb-sticky border-t border-line-dark bg-surface-dark text-ink-inverse">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-start max-md:justify-items-center max-md:text-center">
          <div>
            <Logo height={40} />
          </div>
          {site.legalLinks.length ? (
            <nav aria-label="Footer">
              <ul className="grid gap-y-1">
                {site.legalLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="inline-flex min-h-11 items-center text-ink-inverse-muted hover:text-ink-inverse">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line-dark pt-6 text-sm text-ink-inverse-muted sm:flex-row sm:justify-between max-md:items-center max-md:text-center">
          <p>&copy; {site.copyrightYear} {site.brand}.</p>
          <p>{site.brandLine}</p>
        </div>
      </div>
    </footer>
  );
}
