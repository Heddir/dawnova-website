'use client'

// Shown only if the whole app crashes. It cannot rely on globals.css, so the
// brand colours are written in directly.
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en-NG">
      <body style={{ minHeight: '100vh', margin: 0, display: 'grid', placeItems: 'center', background: '#FBF7F0', color: '#0E1726', fontFamily: 'system-ui, sans-serif', textAlign: 'center', padding: 24 }}>
        <div>
          <h1 style={{ fontSize: 28, margin: 0 }}>Something went wrong.</h1>
          <p style={{ color: '#5C628A', margin: '12px 0 24px' }}>Please try again. If it keeps happening, message us on WhatsApp.</p>
          <button onClick={() => reset()} style={{ height: 48, padding: '0 22px', borderRadius: 10, border: 0, background: '#0E1726', color: '#FBF7F0', fontWeight: 600, fontSize: 15, cursor: 'pointer' }}>Try again</button>
        </div>
      </body>
    </html>
  )
}
