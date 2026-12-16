import Link from 'next/link'
import { SymbolArt } from '@/components/Design'

export default function NotFound() {
  return (
    <section className="editorial center-state">
      <div className="w-20 mb-6 text-rust"><SymbolArt index={8}/></div>
      <div className="eyebrow mb-3">404</div>
      <h1>Page <em>not found</em></h1>
      <p className="my-6">The page you’re looking for may have moved.</p>
      <Link href="/" className="pill">Back to home</Link>
    </section>
  )
}
