import { Logo } from "@/components/Logo";
import { RegisterButton } from "@/components/registration/RegisterButton";

/**
 * Simple brand header with one conversion goal .
 * No section navigation: the page is a single, linear sales story.
 */
export function Header() {
  return (
    <header className="on-dark sticky top-0 z-50 bg-surface-dark text-ink-inverse">
      <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-4">
        <a href="#top" className="flex items-center rounded-sm py-2" aria-label="FitHappns, back to top">
          <Logo height={30} priority />
        </a>
        <span className="hidden sm:block">
          <RegisterButton location="header" variant="primary-on-dark" size="sm" />
        </span>
      </div>
    </header>
  );
}
