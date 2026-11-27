import Image from 'next/image'
import { Header, Footer } from './components/Chrome'
import { Mark } from './components/brand'
import WaitlistForm from './components/WaitlistForm'
import ReceiptChecker from './components/ReceiptChecker'
import FeeCalculator from './components/FeeCalculator'
import { whatsappLink } from './site-config'

// Copy rules (see CLAUDE.md): plain words, sentence case, "you" for the seller,
// "your buyer" for their customer, every number real or marked as an example.

const WA_JOIN = 'Hello Dawnova, I sell on WhatsApp and I want to join the beta.'

function Tear() {
  return <div className="tear" aria-hidden="true" />
}

function ReceiptRows() {
  return (
    <>
      <ul className="receipt__items">
        <li><span>Jollof rice tray</span><span className="amount">₦18,000</span></li>
        <li><span>Chicken, peppered × 2</span><span className="amount">₦15,000</span></li>
        <li><span>Delivery, Yaba</span><span className="amount">₦2,500</span></li>
      </ul>
      <div className="receipt__total"><span>Total</span><span className="amount">₦35,500</span></div>
    </>
  )
}

function ChatMock() {
  return (
    <figure className="hero__media">
      <div className="phone">
        <div className="phone__top">
          <div className="phone__avatar" aria-hidden="true">A</div>
          <div>
            <p className="phone__name">Ada&apos;s Kitchen</p>
            <p className="phone__sub">Business account</p>
          </div>
        </div>
        <div className="msgs">
          <div className="msg msg--in seq seq-1">Good morning. I want the jollof tray and 2 peppered chicken for Saturday. How do I pay?<span className="msg__time">10:31</span></div>
          <div className="msg msg--out seq seq-2">
            Here&apos;s your order. Pay inside the link and you&apos;ll get a receipt straight away.
            <div className="linkcard">
              <span className="linkcard__site"><Mark size={12} /> Dawnova</span>
              <span className="linkcard__title">Ada&apos;s Kitchen · Order #1042</span>
              <span className="muted small">3 items · ₦35,500</span>
            </div>
            <span className="msg__time">10:33</span>
          </div>
          <div className="msg msg--in msg--receipt seq seq-3">
            <article className="receipt receipt--inchat" aria-label="Example sealed receipt">
              <div className="receipt__head">
                <div>
                  <p className="receipt__eyebrow">Receipt</p>
                  <p className="receipt__shop">Ada&apos;s Kitchen</p>
                </div>
              </div>
              <ReceiptRows />
              <p className="receipt__sealed"><span className="pill pill--proof">Sealed</span> Paid by transfer · confirmed with the bank</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="stamp" src="/brand/seal.svg" alt="Dawnova Seal" width={86} height={86} />
            </article>
            <span className="msg__time">10:42</span>
          </div>
        </div>
      </div>
      <figcaption className="example-tag">Example chat. Names and amounts are illustrations.</figcaption>
    </figure>
  )
}

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: 'Does Dawnova hold my money?',
    a: 'No. Buyers pay through Paystack, a licensed payment company, and the money settles into your own bank account, usually the next working day. Dawnova never holds it.',
  },
  {
    q: 'What does it cost?',
    a: 'The Free plan is free forever. When a buyer pays through Dawnova checkout, Dawnova takes 0.5% of the order, never more than ₦500. Pro is ₦5,000 a month and takes no Dawnova fee. Paystack charges its own fee on both plans. Orders you record yourself are never charged.',
  },
  {
    q: 'What is the Seal?',
    a: 'A mark that appears only on payments Dawnova has confirmed with the bank. Your buyer can open a sealed receipt from a link or QR code and see who was paid, how much, for what and when. Nobody can add a Seal by hand or buy one.',
  },
  {
    q: 'Do my buyers need to download an app?',
    a: 'No. Order links, receipts and order updates open in any phone browser. Your buyer pays by transfer, card or USSD.',
  },
  {
    q: 'I already use a payment link or another store app. Can I still use Dawnova?',
    a: 'Yes. You can record any order in Dawnova in a few seconds, however it was paid, so all your sales are in one place. Only payments made through Dawnova checkout get a Seal and count toward your Proven profile.',
  },
  {
    q: 'When can I start?',
    a: 'The beta opens to the first 50 sellers in March 2027, starting with fashion and beauty sellers. Join the list and we will contact you before then.',
  },
  {
    q: 'What happens to my data?',
    a: (
      <>
        We use it to run your account and we never sell it. You can download or delete your records at any time. Read the <a href="/privacy">privacy policy</a>.
      </>
    ),
  },
]

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        {/* Hero */}
        <section className="hero">
          <div className="wrap hero__grid">
            <div className="hero__copy">
              <p className="hero__kicker"><Mark size={18} /> For sellers on WhatsApp and Instagram</p>
              <h1>Every sale,<br />proven.</h1>
              <p className="hero__lead">
                A free sales record and checkout link for the orders you take in chat. When your buyer pays through Dawnova, they get a sealed receipt anyone can check, and every sale builds your name.
              </p>
              <WaitlistForm id="hero" />
              <p className="hero__note">
                Free forever · Beta opens to 50 sellers in March 2027 ·{' '}
                <a href={whatsappLink(WA_JOIN)} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              </p>
            </div>
            <ChatMock />
          </div>
          <div className="wrap rails" aria-label="How buyers pay">
            <span>Bank transfer</span><span>Card</span><span>USSD</span><span>Payments by Paystack</span><span>Settles to your own bank, next working day</span>
          </div>
        </section>

        <Tear />

        {/* Problem */}
        <section className="section" aria-labelledby="problem-title">
          <div className="wrap problem">
            <h2 id="problem-title" className="display">A screenshot is not proof.</h2>
            <div className="problem__body">
              <p className="lead">
                Nigerians buy from strangers in chat every day, and neither side can prove anything. Alerts can be faked. Reviews can be typed by anyone. Honest sellers look exactly like the scammers.
              </p>
              <div className="stats">
                <div className="stat">
                  <p className="stat__num">83%</p>
                  <p>of Nigerians surveyed have bought something through social media.</p>
                </div>
                <div className="stat">
                  <p className="stat__num">57%</p>
                  <p>of those who were scammed online say it happened on social media.</p>
                </div>
              </div>
              <p className="source">
                Visa survey by Wakefield Research, 2026, reported by{' '}
                <a href="https://www.newsghana.com.gh/most-nigerians-now-shop-with-ai-visa-finds/" target="_blank" rel="noopener noreferrer">News Ghana</a>.
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="section section--sunken" id="how" aria-labelledby="how-title">
          <div className="wrap">
            <h2 id="how-title" className="h2 center">From &quot;how do I pay?&quot; to proof, in one chat.</h2>
            <ol className="flow">
              <li className="flow__step">
                <div className="screen">
                  <div className="screen__bar"><Mark size={14} /> Order #1042</div>
                  <p className="screen__title">Ada&apos;s Kitchen</p>
                  <div className="screen__line"><span>Jollof rice tray</span><b>₦18,000</b></div>
                  <div className="screen__line"><span>Chicken × 2</span><b>₦15,000</b></div>
                  <div className="screen__line"><span>Delivery</span><b>₦2,500</b></div>
                  <span className="screen__btn">Pay ₦35,500</span>
                </div>
                <h3><span className="num">1</span> Send an order link</h3>
                <p>Add your products once. When a buyer asks, send a link in the chat with the items, the price and delivery.</p>
              </li>
              <li className="flow__step">
                <div className="screen">
                  <div className="screen__bar"><Mark size={14} /> Today</div>
                  <div className="notif">
                    <span className="pill pill--proof">Paid</span>
                    <p><b>₦35,500</b> from Chioma O.</p>
                    <p className="muted small">Confirmed with the bank · 10:42</p>
                  </div>
                  <div className="notif notif--dim">
                    <span className="pill pill--pending">Awaiting payment</span>
                    <p><b>₦9,500</b> · Order #1043</p>
                  </div>
                </div>
                <h3><span className="num">2</span> Dawnova confirms the payment</h3>
                <p>Your buyer pays by transfer, card or USSD. The order turns Paid on its own once the bank confirms, so a fake alert never gets your goods.</p>
              </li>
              <li className="flow__step">
                <div className="screen">
                  <div className="screen__bar"><Mark size={14} /> Order #1042</div>
                  <p className="screen__title">Did your order arrive?</p>
                  <span className="screen__btn">Got it, as described</span>
                  <span className="screen__btn screen__btn--ghost">Not as described</span>
                  <p className="muted small" style={{ marginTop: 10 }}>Only the buyer of a sealed order can answer.</p>
                </div>
                <h3><span className="num">3</span> Your buyer confirms delivery</h3>
                <p>They get a sealed receipt and a link to follow the order. When it arrives, they confirm it, and that goes on your record.</p>
              </li>
            </ol>
            <p className="flow__note">
              Took an order some other way? Record it in seconds, free. It counts in your sales for today, this week and this month. Only payments through Dawnova checkout get a Seal.
            </p>
          </div>
        </section>

        {/* The Seal: dark */}
        <section className="section section--ink" id="seal" aria-labelledby="seal-title">
          <div className="wrap seal">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/seal.svg" alt="" width={120} height={120} className="seal__big" />
              <h2 id="seal-title" className="display">Ask for the Seal.</h2>
              <p className="lead">
                The Dawnova Seal appears only on payments Dawnova has confirmed with the bank. A screenshot can be edited. A Seal can be checked, by anyone, from any phone.
              </p>
              <ul className="checks checks--light">
                <li>Shows who was paid, how much, for what and when.</li>
                <li>Opens from a link or a QR code, with nothing to install.</li>
                <li>Can&apos;t be added by hand, bought, or copied onto another receipt.</li>
              </ul>
            </div>
            <ReceiptChecker />
          </div>
        </section>

        {/* Proven profile */}
        <section className="section" aria-labelledby="proven-title">
          <div className="wrap split">
            <figure className="split__media">
              <article className="profile" aria-label="Example Proven profile">
                <div className="profile__top">
                  <div className="profile__avatar" aria-hidden="true">T</div>
                  <div>
                    <p className="profile__name">Tobi Thrift</p>
                    <p className="badge"><Mark size={16} /> Proven seller</p>
                  </div>
                </div>
                <p className="muted small" style={{ marginTop: 12 }}>Trading on Dawnova since March 2027 · Lagos</p>
                <div className="profile__stats">
                  <div className="profile__stat"><b>214</b><span>sealed orders</span></div>
                  <div className="profile__stat"><b>97%</b><span>as described</span></div>
                  <div className="profile__stat"><b>8 mo</b><span>on Dawnova</span></div>
                </div>
                <div className="profile__review">
                  <span className="pill pill--proof">Got it, as described</span>
                  <span className="muted small">Ifeoma · 2 days ago</span>
                </div>
              </article>
              <figcaption className="example-tag">Example profile. Figures are illustrations.</figcaption>
            </figure>
            <div>
              <h2 id="proven-title" className="h2">Your record sells for you.</h2>
              <p className="lead">
                Every sealed sale and every buyer confirmation builds your Proven profile: a public page that shows how long you have traded, how many sealed orders you have delivered and how many buyers got what they paid for.
              </p>
              <ul className="checks">
                <li>Share it in your bio or on your WhatsApp Status.</li>
                <li>Built only from payments Dawnova confirmed. Nobody can pay for a better one.</li>
                <li>A &quot;not as described&quot; stays on the record too, so it means something.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Everyday tools */}
        <section className="section section--sunken" aria-labelledby="tools-title">
          <div className="wrap tools">
            <h2 id="tools-title" className="h2">And the everyday tools, done properly.</h2>
            <dl className="tools__list">
              <div><dt>Sales that add up</dt><dd>Paid and hand-recorded orders in one place, with today, this week and this month counted for you.</dd></div>
              <div><dt>Status cards</dt><dd>Turn a product into a WhatsApp Status image with its price and link in one tap.</dd></div>
              <div><dt>A shop page</dt><dd>One link with all your products that buyers can order from directly.</dd></div>
              <div><dt>Help from a person</dt><dd>Questions answered on WhatsApp between 9am and 9pm.</dd></div>
            </dl>
          </div>
        </section>

        {/* Pricing */}
        <section className="section" id="pricing" aria-labelledby="pricing-title">
          <div className="wrap">
            <h2 id="pricing-title" className="h2">Free to start. We earn only when you get paid.</h2>
            <p className="lead">Orders you record yourself are never charged. The Seal, buyer confirmation and your Proven profile are free on every plan.</p>
            <div className="pricing">
              <div className="plans">
                <div className="plan">
                  <p className="plan__name">Free</p>
                  <p className="plan__price">₦0 <small>forever</small></p>
                  <p className="plan__fee">0.5% on checkout payments, never more than ₦500 an order.</p>
                  <ul>
                    <li>Seal, buyer confirmation, Proven profile</li>
                    <li>Unlimited hand-recorded orders</li>
                    <li>Up to 50 products</li>
                    <li>Shop page at dawnova.shop/yourname</li>
                  </ul>
                </div>
                <div className="plan">
                  <p className="plan__name">Pro</p>
                  <p className="plan__price">₦5,000 <small>a month</small></p>
                  <p className="plan__fee">No Dawnova fee. Or ₦50,000 a year.</p>
                  <ul>
                    <li>Everything in Free</li>
                    <li>Unlimited products, 3 staff accounts</li>
                    <li>Your own domain, no Dawnova branding</li>
                    <li>Full history, best sellers, repeat buyers</li>
                  </ul>
                </div>
              </div>
              <FeeCalculator />
            </div>
            <p className="fine">
              Paystack charges its own fee on both plans: 1.5% + ₦100, with the ₦100 waived under ₦2,500 and the total never more than ₦2,000. Prices may change after the beta. The free plan, free hand-recorded orders and the free Seal will not.
            </p>
          </div>
        </section>

        {/* Founder */}
        <section className="section section--sunken" aria-labelledby="founder-title">
          <div className="wrap founder">
            <Image src="/habeeb.png" alt="Habeeb Ayodeji Sina-Omigbule" width={180} height={180} />
            <div>
              <h2 id="founder-title" className="h2">Built in Nigeria, for how Nigerians sell.</h2>
              <blockquote>
                &quot;Honest sellers lose buyers because they can&apos;t prove they&apos;re honest. Dawnova gives every sale a receipt that can be checked, so the good ones finally stand out.&quot;
              </blockquote>
              <p className="founder__cite">Habeeb Ayodeji Sina-Omigbule, Founder and CEO</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" id="faq" aria-labelledby="faq-title">
          <div className="wrap faqwrap">
            <h2 id="faq-title" className="h2">Questions sellers ask us.</h2>
            <div className="faq">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="wrap" id="join" aria-labelledby="join-title">
          <div className="cta">
            <div>
              <h2 id="join-title" className="display">Be one of the first 50.</h2>
              <p className="lead">The beta opens in March 2027, starting with fashion and beauty sellers. Join the list and we will contact you before then.</p>
            </div>
            <div>
              <WaitlistForm id="join" />
              <a className="wa-link" href={whatsappLink(WA_JOIN)} target="_blank" rel="noopener noreferrer">
                <span className="wa-dot" aria-hidden="true" /> Or chat with us on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
