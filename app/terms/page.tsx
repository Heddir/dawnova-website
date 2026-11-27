import type { Metadata } from 'next'
import { Header, Footer } from '../components/Chrome'

export const metadata: Metadata = { title: 'Terms', alternates: { canonical: '/terms' } }

export default function Terms() {
  return (
    <>
      <Header />
      <main id="main" className="wrap legal">
        <h1>Terms of use</h1>
        <p className="muted">Dawnova Technologies. Last updated 27 November 2026.</p>
        <p>This is a pre-launch website for Dawnova. It is not an offer to sell anything, and nothing on it forms a contract.</p>
        <ul>
          <li>Joining the beta list puts you in a queue. It does not guarantee access on any date or at any price.</li>
          <li>Dates on this site, including the March 2027 beta, are current plans and may move.</li>
          <li>The chat, receipt and profile pictures on this site are illustrations of software in development. Names and figures in them are examples.</li>
          <li>Prices and features may change before launch. The free plan, free hand-recorded orders and the free Seal will stay free.</li>
          <li>You must be 18 or older to join the beta list.</li>
        </ul>
        <p>Full terms of service will be published before the beta opens.</p>
      </main>
      <Footer />
    </>
  )
}
