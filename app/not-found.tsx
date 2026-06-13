import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <p className="text-sm uppercase tracking-widest text-muted-foreground">404</p>
      <h1 className="mt-4 text-3xl font-semibold">Page introuvable</h1>
      <p className="mt-3 text-muted-foreground">
        Cette question ou page n&apos;existe pas dans CodePrep.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  )
}
