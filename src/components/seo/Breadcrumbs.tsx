import Link from "next/link";

type Crumb = { name: string; href: string };

/**
 * Visible breadcrumb trail. Pairs with `breadcrumbSchema()` so the structured
 * data always matches what is on the page. The current page is the last item
 * and is not a link.
 */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
        <li>
          <Link
            href="/"
            className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Home
          </Link>
        </li>
        {trail.map((item, index) => {
          const current = index === trail.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              {current ? (
                <span aria-current="page" className="text-foreground/75">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
