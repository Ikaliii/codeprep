import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold">CodePrep</p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            Préparez vos entretiens techniques avec de vraies questions posées en France et à
            l&apos;international.
          </p>
        </div>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <Link href="/questions" className="hover:text-foreground">
            Questions
          </Link>
          <Link href="/practice" className="hover:text-foreground">
            Pratique orale
          </Link>
        </div>
      </div>
    </footer>
  )
}
