import Link from 'next/link'
import { Header, Footer } from './components/Chrome'
import { Mark } from './components/brand'

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="wrap legal" style={{ textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}><Mark size={72} /></div>
        <h1>This page doesn&apos;t exist.</h1>
        <p className="muted" style={{ marginTop: 12 }}>The link may be old or mistyped.</p>
        <p style={{ marginTop: 24 }}><Link className="btn btn--primary" href="/">Go to the homepage</Link></p>
      </main>
      <Footer />
    </>
  )
}
