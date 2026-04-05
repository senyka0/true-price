import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy | True Price',
  description: 'Privacy policy for True Price website visitors.',
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-6">Privacy Policy</h1>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              We collect only the information required to respond to requests submitted through the website, such
              as your name, phone number, and email address.
            </p>
            <p>
              Your data is used solely for communication regarding franchise or customer requests and is not sold to
              third parties.
            </p>
            <p>
              By using this website, you consent to this policy. If you need your data removed, contact us at
              <a href="mailto:info@trueprice.ua" className="text-primary hover:text-primary/80 ml-1">
                info@trueprice.ua
              </a>
              .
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
