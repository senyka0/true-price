import Link from 'next/link'

export const metadata = {
  title: 'Terms of Use | True Price',
  description: 'Terms of use for True Price website.',
}

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-6">Terms of Use</h1>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>This website provides information about True Price restaurants, pricing format, and franchise opportunities.</p>
            <p>All content is provided for informational purposes and may be updated without prior notice.</p>
            <p>
              By submitting any form on the website, you confirm that the provided contact details are accurate and
              belong to you.
            </p>
          </div>
          <Link href="/" className="inline-block mt-10 text-primary hover:text-primary/80">
            Back to home
          </Link>
        </div>
      </section>
    </main>
  )
}
