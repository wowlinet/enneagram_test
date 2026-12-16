'use client'

import Script from 'next/script'
import { useEffect, useState, useSyncExternalStore } from 'react'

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

function hasConsent() {
  try {
    return localStorage.getItem(preferenceKey) === 'granted'
  } catch {
    return false
  }
}

function subscribe(update: () => void) {
  window.addEventListener('storage', update)
  window.addEventListener('pageshow', update)
  window.addEventListener('clarity-preference', update)
  return () => {
    window.removeEventListener('storage', update)
    window.removeEventListener('pageshow', update)
    window.removeEventListener('clarity-preference', update)
  }
}

function useConsent() {
  return useSyncExternalStore(subscribe, hasConsent, () => false)
}

export function ClaritySettings() {
  const allowed = useConsent()
  const [error, setError] = useState(false)

  function changePreference(enabled: boolean) {
    try {
      localStorage.setItem(preferenceKey, enabled ? 'granted' : 'denied')
      setError(false)
      window.dispatchEvent(new Event('clarity-preference'))
    } catch {
      setError(true)
    }
  }

  return (
    <div className="mt-3">
      <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-medium">
        <input type="checkbox" className="h-4 w-4" checked={allowed}
          onChange={event => changePreference(event.target.checked)} />
        Allow Microsoft Clarity analytics and session recordings
      </label>
      {error && <p role="alert">Your browser could not save this preference.</p>}
    </div>
  )
}

export default function Clarity() {
  const allowed = useConsent()
  const [eligible, setEligible] = useState(false)

  useEffect(() => {
    setEligible(!/^\/(test|results)(\/|$)/.test(location.pathname))
  }, [])

  useEffect(() => {
    if (!allowed && window.clarity && !hasConsent()) stopRecording()
  }, [allowed])

  if (!eligible || !allowed) return null

  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">{`
      (function(c,l,a,r,i,t,y){
        if(c[a]) return;
        c[a]=function(){(c[a].q=c[a].q||[]).push(arguments)};
        c[a]('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "ztxi7rg11a");
    `}</Script>
  )
}
