import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="text-center max-w-md">
        <div className="mb-6 sm:mb-8">
          <h1 className="font-serif text-6xl sm:text-8xl font-bold text-primary mb-3 sm:mb-4">404</h1>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 sm:mb-4">Сторінку не знайдено</h2>
          <p className="text-muted-foreground leading-relaxed">
            На жаль, сторінка, яку ви шукаєте, не існує або була переміщена.
          </p>
        </div>
        
        <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Link href="/">
            <Home className="w-5 h-5 mr-2" />
            Повернутися на головну
          </Link>
        </Button>
      </div>
    </div>
  )
}
