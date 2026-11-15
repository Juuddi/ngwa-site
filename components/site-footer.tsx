import { siteLinks, siteName } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-xs text-muted-foreground">
      <span>{siteName}</span>
      <ul className="flex items-center gap-4">
        {siteLinks.map(link => (
          <li key={link.href}>
            <a href={link.href} rel="me noopener noreferrer" className="transition-colors hover:text-foreground">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
