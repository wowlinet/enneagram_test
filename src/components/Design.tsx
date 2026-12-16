import Link from 'next/link'
import { ArrowRight, Sunrise } from 'lucide-react'
import s from '@/app/home.module.css'

export const palette = ['#ba5b38','#c25c75','#b48020','#8c64aa','#477cae','#33857e','#db792b','#ad4941','#728846']

export function SymbolArt({ index }: { index: number }) {
  const count = [8, 12, 3, 4, 5, 6, 14, 8, 9][index]
  const shapes = [
    'M0 -43 L13 -13 L0 0 L-13 -13Z',
    'M0 7 C-35 -22 0 -62 0 -30 C0 -62 35 -22 0 7Z',
    'M0 -43 L37 21 L-37 21Z M0 -32 L28 16 L-28 16Z M0 -21 L18 10 L-18 10Z',
    'M0 0 C-62 -20 -3 -72 0 -20 C3 -72 62 -20 0 0Z',
    'M0 -42 L40 -13 L25 34 L-25 34 L-40 -13Z',
    'M0 -42 L19 -11 L0 22 L-19 -11Z',
    'M0 -43 Q16 -12 0 -8 Q-16 -12 0 -43Z',
    'M0 -42 L26 -26 L12 0 L-12 0 L-26 -26Z',
    'M0 10 C-36 0 -20 -42 0 -42 C20 -42 36 0 0 10Z',
  ]
  return <svg aria-hidden="true" viewBox="-46 -46 92 92" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round">
    {Array.from({length: count}, (_, i) => <path key={i} d={shapes[index]} transform={`rotate(${i * (index === 4 ? 14 : index === 2 ? 20 : 360/count)})`} />)}
  </svg>
}

export function Brand() {
  return <Link href="/" className={s.brand}><SymbolArt index={8}/>Enneagram</Link>
}

export function Start() {
  // Enter the private questionnaire in a fresh document without the Clarity runtime.
  // eslint-disable-next-line @next/next/no-html-link-for-pages
  return <a href="/test" className={s.start}>Start free test <ArrowRight size={19}/></a>
}


export function PageIntro({ label, title, accent, children }: {
  label: string
  title: string
  accent: string
  children: React.ReactNode
}) {
  return <header className="page-intro">
    <div className="shell">
      <div className="eyebrow"><Sunrise size={24} strokeWidth={1.6}/>{label}</div>
      <h1>{title} <em>{accent}</em></h1>
      <p>{children}</p>
    </div>
  </header>
}

export function CoverArt({ type, id }: { type?: number | null, id: string }) {
  const index = type ? type - 1 : ((Number(id) || 1) - 1) % 9
  return <div className="cover-art" style={{color:palette[index]}}>
    <SymbolArt index={index}/>
  </div>
}
