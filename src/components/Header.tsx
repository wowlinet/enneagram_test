'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Brand, Start } from './Design'
import s from '@/app/home.module.css'

export default function Header() {
  const [menu, setMenu] = useState(false)
  const testing = usePathname() === '/test'
  return (
    <header className={s.header} onKeyDown={e => { if (e.key === 'Escape') setMenu(false) }}>
      <div className={s.wrap} onClick={e => { if ((e.target as Element).closest('a')) setMenu(false) }}>
        <Brand/>
        <nav id="navigation" className={menu ? s.open : ''}>
          <Link href="/#types">The 9 Types</Link>
          <Link href="/#how">How It Works</Link>
          <Link href="/#reports">Reports</Link>
          <Link href="/articles">Articles</Link>
          <Link href="/#faq">FAQ</Link>
        </nav>
        {testing ? <Link href="/" className="exit-test">Exit test</Link> : <Start/>}
        <button className={s.menu} aria-label="Toggle navigation" aria-controls="navigation"
          aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
      </div>
    </header>
  )
}
