import Clarity from './Clarity'
import Link from 'next/link'
import { Brand } from './Design'
import s from '@/app/home.module.css'

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.wrap}>
        <Brand/>
        <Link href="/about">About</Link>
        <Link href="/articles">Articles</Link>
        <Link href="/resources">Resources</Link>
        <Link href="/privacy-policy">Privacy</Link>
        <Link href="/contact">Contact</Link>
        <a href="https://attachmentstyles.io" target="_blank" rel="noopener noreferrer">Attachment Style Quiz</a>
        <a href="https://lovelanguagequiz.io" target="_blank" rel="noopener noreferrer">love language quiz</a>
        {process.env.NODE_ENV === 'production' && process.env.CLARITY_ENABLED !== 'false' && <Clarity/>}
      </div>
    </footer>
  )
}
