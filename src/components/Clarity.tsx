'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'
import styles from './Clarity.module.css'

const preferenceKey = 'clarity-consent-v1'
type Choice = 'granted' | 'denied'

declare global {
  interface Window {
    clarity?: (command: 'consentv2', consent: {
      ad_Storage: Choice
      analytics_Storage: Choice
    }) => void
  }
}

function stopRecording() {
  window.clarity?.('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' })
  // Removing a script element alone cannot stop an active recorder.
  location.reload()
}

export default function Clarity() {
  const [eligible, setEligible] = useState(false)
  const [choice, setChoice] = useState<Choice>()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    // This decision lasts for the entire document, including back/forward navigation.
    if (/^\/(test|results)(\/|$)/.test(location.pathname)) return
    try {
      const saved = localStorage.getItem(preferenceKey)
      if (saved === 'granted' || saved === 'denied') setChoice(saved)
      else setOpen(true)
    } catch {
      return // Storage is blocked. Leave recording disabled.
    }
    setEligible(true)

    function syncPreference() {
      let saved: string | null = null
      try {
        saved = localStorage.getItem(preferenceKey)
      } catch {
        // Treat lost access to storage as a withdrawal.
      }
      if (saved !== 'granted' && window.clarity) {
        stopRecording()
        return
      }
      setChoice(saved === 'granted' ? 'granted' : 'denied')
      setOpen(!saved)
    }
    function onStorage(event: StorageEvent) {
      if (event.key === preferenceKey || event.key === null) syncPreference()
    }
    function onRestore(event: PageTransitionEvent) {
      if (event.persisted) syncPreference()
    }
    window.addEventListener('storage', onStorage)
    window.addEventListener('pageshow', onRestore)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('pageshow', onRestore)
    }
  }, [])

  function choose(next: Choice) {
    try {
      localStorage.setItem(preferenceKey, next)
    } catch {
      next = 'denied'
    }
    setOpen(false)
    setChoice(next)
    if (choice === 'granted' && next === 'denied') stopRecording()
  }

  if (!eligible) return null

  return (
    <>
      <button onClick={() => setOpen(!open)} aria-expanded={open}>Clarity settings</button>
      {open && (
        <aside className={styles.notice} aria-label="Microsoft Clarity preferences">
          <p>Allow Microsoft Clarity to use analytics cookies and record clicks and scrolling to improve this site? Test and results pages are excluded. <a href="/privacy-policy#clarity">Learn more</a></p>
          <div className={styles.actions}>
            <button className="pill quiet" onClick={() => choose('denied')}>Decline</button>
            <button className="pill" onClick={() => choose('granted')}>Allow Clarity</button>
          </div>
        </aside>
      )}
      {choice === 'granted' && (
        <Script id="microsoft-clarity" strategy="afterInteractive">{`
          (function(c,l,a,r,i,t,y){
            if(c[a]) return;
            c[a]=function(){(c[a].q=c[a].q||[]).push(arguments)};
            c[a]('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "ztxi7rg11a");
        `}</Script>
      )}
    </>
  )
}
