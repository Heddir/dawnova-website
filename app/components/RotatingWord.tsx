'use client'

import { useEffect, useState } from 'react'

// The hero's moving word: "Every sale / order / plate / download / delivery, proven."
// Only words the beta can honestly deliver (no "booking" until bookings ship).
// It shows that Dawnova is for every kind of business, in the headline itself.
// Screen readers get the plain sentence once (see page.tsx); this part is hidden from them.
// With reduced motion, or before JavaScript runs, it simply reads "sale,".
const WORDS = ['sale', 'order', 'plate', 'download', 'delivery']
const HOLD_MS = 2200

export default function RotatingWord() {
  const [i, setI] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return
    const start = window.setTimeout(() => setRunning(true), 0)
    let timer = window.setInterval(() => setI((n) => (n + 1) % WORDS.length), HOLD_MS)
    // Stop while the tab is hidden, so the word doesn't race ahead in the background.
    const onVis = () => {
      window.clearInterval(timer)
      if (!document.hidden) timer = window.setInterval(() => setI((n) => (n + 1) % WORDS.length), HOLD_MS)
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  const prev = (i - 1 + WORDS.length) % WORDS.length

  return (
    <span className={`rot${running ? ' is-running' : ''}`} aria-hidden="true">
      {WORDS.map((w, n) => (
        <span key={w} className={`rot__w${n === i ? ' is-on' : ''}${running && n === prev ? ' is-out' : ''}`}>
          {w},
        </span>
      ))}
    </span>
  )
}
