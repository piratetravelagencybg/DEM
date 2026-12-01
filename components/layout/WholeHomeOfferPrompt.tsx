'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { WHOLE_HOME_OFFER } from '@/lib/whole-home'
import styles from './WholeHomeOfferPrompt.module.css'

const DELAY_MS = 50_000
const DISPLAY_KEY = 'dem:whole-home-offer:shown'
const offerPage = encodeURI(WHOLE_HOME_OFFER.servicePath).slice(0, -1)
const maximumTier = WHOLE_HOME_OFFER.tiers.at(-1)!
const eligibleSections = new Set([
  '', 'услуги', 'проекти', '3d-проекти', 'блог', 'софия', 'благоевград',
  'сандански', 'дупница', 'петрич', 'цени', 'кухни-с-остров', 'за-нас',
].map(encodeURI))

function wasShown() {
  try {
    return sessionStorage.getItem(DISPLAY_KEY) === '1'
  } catch {
    return false
  }
}

function markShown() {
  try {
    sessionStorage.setItem(DISPLAY_KEY, '1')
  } catch {
    // The mounted component still remembers the impression.
  }
}

function trackOffer(event: 'whole_home_prompt_view' | 'whole_home_prompt_click') {
  const { dataLayer } = window as Window & { dataLayer?: Record<string, string>[] }
  dataLayer?.push({ event, page_path: window.location.pathname })
}

export default function WholeHomeOfferPrompt() {
  const pathname = usePathname()
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(false)
  const shown = useRef(false)

  useEffect(() => {
    if (wasShown()) return

    let remaining: number = DELAY_MS
    let started: number | undefined
    let timeout: ReturnType<typeof setTimeout> | undefined

    const pause = () => {
      if (started === undefined) return
      remaining = Math.max(0, remaining - (performance.now() - started))
      started = undefined
      clearTimeout(timeout)
    }

    const syncVisibility = () => {
      pause()
      if (document.visibilityState !== 'visible') return

      started = performance.now()
      timeout = setTimeout(() => {
        started = undefined
        remaining = 0
        setReady(true)
      }, remaining)
    }

    syncVisibility()
    document.addEventListener('visibilitychange', syncVisibility)
    return () => {
      pause()
      document.removeEventListener('visibilitychange', syncVisibility)
    }
  }, [])

  useEffect(() => {
    setOpen(false)
    if (!ready || !pathname || shown.current || wasShown()) return
    const encodedPath = new URL(pathname, window.location.origin).pathname.replace(/\/$/, '')
    const section = encodedPath.split('/')[1] ?? ''
    if (encodedPath === offerPage || !eligibleSections.has(section)) return

    let frame = 0
    const tryOpen = () => {
      if (shown.current || document.visibilityState !== 'visible') return
      const focused = document.activeElement
      if (focused?.closest('form, input, select, textarea, [contenteditable], [role="dialog"]')) return
      if (document.querySelector('dialog[open], [aria-modal="true"]')) return

      shown.current = true
      markShown()
      setOpen(true)
      trackOffer('whole_home_prompt_view')
    }

    const retryAfterFocus = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(tryOpen)
    }

    tryOpen()
    document.addEventListener('focusout', retryAfterFocus)
    document.addEventListener('visibilitychange', tryOpen)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('focusout', retryAfterFocus)
      document.removeEventListener('visibilitychange', tryOpen)
    }
  }, [pathname, ready])

  if (!open) return null

  return (
    <aside
      aria-labelledby="whole-home-prompt-title"
      className={styles.prompt}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false)
      }}
    >
      <button
        type="button"
        className={styles.close}
        aria-label="Затвори офертата"
        onClick={() => setOpen(false)}
      >
        <X size={20} aria-hidden="true" />
      </button>
      <p className={styles.new}>НОВО</p>
      <h2 id="whole-home-prompt-title" className={styles.title}>
        До <strong>{maximumTier.discount}%</strong> отстъпка
      </h2>
      <p className={styles.lead}>Цялостно обзавеждане и интериорен дизайн</p>
      <p className={styles.rule}>Върху мебелите при общ проект и изработка.</p>
      <Link
        href={WHOLE_HOME_OFFER.href}
        className={styles.action}
        onClick={() => {
          trackOffer('whole_home_prompt_click')
          setOpen(false)
        }}
      >
        Вижте как
      </Link>
    </aside>
  )
}
