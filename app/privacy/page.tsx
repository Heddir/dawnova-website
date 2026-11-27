import type { Metadata } from 'next'
import { Header, Footer } from '../components/Chrome'
import { SETTINGS, whatsappLink } from '../site-config'

export const metadata: Metadata = { title: 'Privacy policy', alternates: { canonical: '/privacy' } }

// Plain-language policy for the pre-launch website. Have a Nigerian lawyer
// review it before the beta opens; the product will need a fuller policy.
export default function Privacy() {
  return (
    <>
      <Header />
      <main id="main" className="wrap legal">
        <h1>Privacy policy</h1>
        <p className="muted">Dawnova Technologies. Last updated 27 November 2026.</p>

        <h2>Who is responsible for your data</h2>
        <p>Dawnova Technologies, a Nigerian company founded by Habeeb Ayodeji Sina-Omigbule, controls the information collected through this website, under the Nigeria Data Protection Act 2023.</p>

        <h2>What we collect</h2>
        <p>Only the email address you type into the beta form, the kind of business you pick, and the date you sent it. If you message us on WhatsApp, we also see your WhatsApp number and what you write. We use no advertising cookies and we do not follow you across other websites. We count visits with Vercel Analytics, which uses no cookies and does not identify you.</p>

        <h2>Why we hold it</h2>
        <p>You give us your email so we can tell you when the Dawnova beta opens. We use the kind of business you pick to choose the founding 100 fairly across shops, food, digital and provisions. Your consent is the only reason we hold it, and you can withdraw it at any time.</p>

        <h2>Where it is kept</h2>
        <p>In our waitlist database, hosted by Supabase. We never sell or rent it, and we do not share it with anyone for their own marketing.</p>

        <h2>How long we keep it</h2>
        <p>Until the beta has opened and you have had the chance to take up your place, or until you ask us to delete it, whichever comes first.</p>

        <h2>Your rights</h2>
        <p>
          You can ask to see, correct or delete the data we hold about you, free of charge.{' '}
          {SETTINGS.contactEmail
            ? <>Email <a href={`mailto:${SETTINGS.contactEmail}`}>{SETTINGS.contactEmail}</a>.</>
            : <>Message us on <a href={whatsappLink('Hello Dawnova, I have a privacy request.')} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</>}
        </p>
      </main>
      <Footer />
    </>
  )
}
