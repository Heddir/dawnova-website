import Image from 'next/image'
import { Header, Footer } from './components/Chrome'
import { Mark } from './components/brand'
import WaitlistForm from './components/WaitlistForm'
import ReceiptChecker from './components/ReceiptChecker'
import FeeCalculator from './components/FeeCalculator'
import RotatingWord from './components/RotatingWord'
import BusinessTypes from './components/BusinessTypes'
import { whatsappLink } from './site-config'

// Copy rules (see CLAUDE.md): plain words, sentence case, "you" for the seller,
// "your buyer" for their customer, every number real or marked as an example.

const WA_JOIN = 'Hello Dawnova, I sell in chat and I want to join the beta.'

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
    a: 'The Free plan has no monthly fee, and there will always be a free plan. When a buyer pays through Dawnova checkout, Dawnova takes 0.5% of the order, never more than ₦500 an order. Once you sell more than about ₦1.5 million a month through checkout, Pro costs less, and Dawnova tells you when you reach that point. Pro is ₦7,500 a month and takes no Dawnova fee. Paystack charges its own fee on both plans. Orders you record yourself are never charged.',
  },
  {
    q: 'What is the Seal?',
    a: 'A mark that appears only on payments Dawnova has confirmed with the bank. Anyone can scan the QR on a sealed receipt with a phone camera, or type its code, and see who was paid, how much, for what and when, on dawnova.shop. A copied Seal picture has no record behind it, so the check shows it up at once.',
  },
  {
    q: 'Do my buyers need to download an app?',
    a: 'No. Order links, receipts and order updates open in any phone browser. Your buyer pays by transfer, card or USSD.',
  },
  {
    q: 'How is this different from Bumpa or a payment link?',
    a: 'Store apps like Bumpa are good at running a shop, and a payment link takes money. Dawnova does the everyday parts too (store page, orders, stock, customers, discount codes, expenses and profit) and adds what they do not: a receipt your buyer can check, buyer confirmation, and a public record of your real sales. It is free to start, Pro is ₦7,500 a month billed monthly, and it handles menus and files as well as products. Already using another tool? Record any order in Dawnova in seconds, however it was paid; only payments through Dawnova checkout get a Seal.',
  },
  {
    q: 'Can my kind of business use Dawnova?',
    a: 'If you take orders in chat and get paid by transfer, card or USSD, yes. Shops, food sellers, digital creators and provision stores can join the beta. Bookings for services, hotels and shortlets come later.',
  },
  {
    q: 'When can I start?',
    a: 'The beta opens to 100 founding businesses in March 2027, spread across shops, food, digital and provisions, then opens to everyone on the list in waves. Founding businesses get Pro free for the whole beta, until the end of May 2027, and keep a founding badge on their Proven profile, in return for telling us honestly what works. After that, they choose Free or Pro like everyone else. Join the list and tell us what you sell.',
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
              <p className="hero__kicker"><Mark size={18} /> For anyone who sells in chat</p>
              <h1>
                <span className="skip">Every sale, proven.</span>
                <span aria-hidden="true" className="hero__stack">Every<br /><RotatingWord /><br />proven.</span>
              </h1>
              <p className="hero__lead">
                Checkout links, a sales record and sealed receipts for shops, kitchens, creators and provision stores. Your buyer pays, the bank confirms it, and they get a receipt anyone can check.
              </p>
              <WaitlistForm id="hero" />
              <p className="hero__note">
                No monthly fee to start · 100 founding businesses from March 2027 ·{' '}
                <a href={whatsappLink(WA_JOIN)} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              </p>
            </div>
            <ChatMock />
          </div>
          <div className="wrap rails" aria-label="How buyers pay">
            <span>Bank transfer</span><span>Card</span><span>USSD</span><span>Payments by Paystack</span><span>Settles to your own bank account</span>
          </div>
        </section>

        <Tear />

        {/* Problem */}
        <section className="section" aria-labelledby="problem-title">
          <div className="wrap">
            <div className="problem reveal">
              <h2 id="problem-title" className="display">A screenshot is not proof.</h2>
              <p className="lead">
                Fake transfer receipts are now sold online for a few hundred naira. Buyers send them, sellers ship, and the money never arrives. Honest sellers lose too: buyers who have been burnt won&apos;t pay a stranger first.
              </p>
            </div>
            <div className="stats stats--three reveal">
              <div className="stat">
                <p className="stat__num">52%</p>
                <p>of 330 traders surveyed had fallen for a fake transaction at least once. 15% stopped accepting transfers.</p>
                <p className="source">
                  <a href="https://saharareporters.com/2026/09/20/investigation-how-online-platform-slipcraft-helps-scammers-fake-transfers-generate" target="_blank" rel="noopener noreferrer">Sahara Reporters</a>, September 2026
                </p>
              </div>
              <div className="stat">
                <p className="stat__num">83%</p>
                <p>of Nigerians surveyed have bought something through social media.</p>
                <p className="source">
                  Visa and Wakefield Research, 2026, via <a href="https://www.newsghana.com.gh/most-nigerians-now-shop-with-ai-visa-finds/" target="_blank" rel="noopener noreferrer">News Ghana</a>
                </p>
              </div>
              <div className="stat">
                <p className="stat__num">57%</p>
                <p>of those scammed online say it happened on social media.</p>
                <p className="source">Same Visa survey, 2026</p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="section section--sunken" id="how" aria-labelledby="how-title">
          <div className="wrap">
            <h2 id="how-title" className="h2 center">From &quot;how do I pay?&quot; to proof, in one chat.</h2>
            <ol className="flow reveal">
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
                <p>Add what you sell once. When a buyer asks, send a link in the chat with the items, the price and delivery.</p>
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
              <ol className="howcheck">
                <li><span><b>Scan the QR</b> with any phone camera, or type the code.</span></li>
                <li><span><b>Check the address</b> says dawnova.shop. Nowhere else.</span></li>
                <li><span><b>See what the bank confirmed.</b> A faked picture has no record behind it.</span></li>
              </ol>
            </div>
            <ReceiptChecker />
          </div>
        </section>

        {/* Every kind of business */}
        <section className="section" id="for" aria-labelledby="for-title">
          <div className="wrap">
            <div className="for__head reveal">
              <h2 id="for-title" className="h2">One Dawnova, whatever you sell.</h2>
              <p className="lead">Pick your kind of business. You get the same checkout and Seal, with the tools that business needs.</p>
            </div>
            <BusinessTypes />
          </div>
        </section>

        {/* Proven profile */}
        <section className="section section--sunken" aria-labelledby="proven-title">
          <div className="wrap split reveal">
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

        {/* What ships in March */}
        <section className="section" id="beta" aria-labelledby="beta-title">
          <div className="wrap reveal">
            <div className="beta__head">
              <h2 id="beta-title" className="h2">What you get in March.</h2>
              <p className="lead">The beta opens with all of this. What comes after is listed too, so you know exactly where we are.</p>
            </div>
            <div className="beta">
              <div className="beta__now">
                <p className="beta__label"><span className="dot dot--now" aria-hidden="true" /> Ready for the beta, March 2027</p>
                <ul className="checks beta__list">
                  <li>Your store page at dawnova.shop/yourname</li>
                  <li>Order links and checkout by transfer, card or USSD</li>
                  <li>The Seal, and a page where anyone can check a receipt</li>
                  <li>Buyer confirmation and your Proven profile</li>
                  <li>Sales for today, this week and this month, hand-recorded orders included</li>
                  <li>Stock that counts down, with low-stock alerts</li>
                  <li>Every customer and what they bought</li>
                  <li>Discount codes, plus expenses and profit on Pro</li>
                  <li>Status cards for WhatsApp</li>
                  <li>Menus with pre-order dates, and files sent the moment payment confirms</li>
                  <li>Export everything, any time</li>
                  <li>Help from a real person on WhatsApp, 9am to 9pm</li>
                </ul>
              </div>
              <div className="beta__next">
                <p className="beta__label"><span className="dot dot--next" aria-hidden="true" /> Next, during 2027</p>
                <ul className="beta__later">
                  <li>Invoices you can send before payment</li>
                  <li>Bulk prices and a who-owes-what list for provision stores</li>
                  <li>Bookings and deposits for salons, tutors, guest houses and shortlets</li>
                  <li>Your own Dawnova account number, for cheaper transfers</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="section" id="pricing" aria-labelledby="pricing-title">
          <div className="wrap">
            <h2 id="pricing-title" className="h2">Start free. Upgrade only when it pays.</h2>
            <p className="lead">Free has no monthly bill: Dawnova takes a small fee only when a buyer pays through checkout. As your sales grow, Pro costs less and does more, and we tell you when you get there. The Seal, buyer confirmation, your Proven profile and exporting your records are free on every plan.</p>
            <div className="pricing">
              <div className="plans">
                <div className="plan">
                  <p className="plan__name">Free</p>
                  <p className="plan__price">₦0 <small>a month</small></p>
                  <p className="plan__fee">0.5% on checkout payments, never more than ₦500 an order.</p>
                  <ul>
                    <li>Seal, buyer confirmation, Proven profile</li>
                    <li>Store page at dawnova.shop/yourname</li>
                    <li>Up to 100 listings: products, menu items or files</li>
                    <li>Unlimited hand-recorded orders</li>
                    <li>Stock alerts, customers, discount codes</li>
                    <li>Sales reports for the last 90 days; export everything any time</li>
                  </ul>
                </div>
                <div className="plan">
                  <p className="plan__name">Pro</p>
                  <p className="plan__price">₦7,500 <small>a month</small></p>
                  <p className="plan__fee">No Dawnova fee. Or ₦75,000 a year. Billed monthly, cancel any time.</p>
                  <ul>
                    <li>Everything in Free</li>
                    <li>Unlimited listings, 3 staff accounts</li>
                    <li>Expenses and profit</li>
                    <li>Full sales history, best sellers, repeat buyers</li>
                    <li>Your own domain, and no &quot;Powered by Dawnova&quot; on your store</li>
                  </ul>
                </div>
              </div>
              <FeeCalculator />
            </div>
            <p className="plans__next">Running several branches or a bigger team? We are planning a Business plan. <a href={whatsappLink('Hello Dawnova, I am interested in the Business plan.')} target="_blank" rel="noopener noreferrer">Tell us what you need</a>.</p>
            <p className="fine">
              Paystack charges its own fee on both plans: 1.5% + ₦100, with the ₦100 waived under ₦2,500 and the total never more than ₦2,000. The Seal and receipts always carry Dawnova&apos;s name on every plan, because that is what buyers check. The founding 100 get Pro free until the end of May 2027. Dawnova tells you in any month that Pro would have cost you less. Prices are reviewed once a year with 60 days&apos; notice. There will always be a free plan, and hand-recorded orders and the Seal stay free.
            </p>
          </div>
        </section>

        {/* Who is behind Dawnova */}
        <section className="section section--sunken" aria-labelledby="founder-title">
          <div className="wrap founder reveal">
            <Image src="/habeeb.png" alt="Habeeb Ayodeji Sina-Omigbule" width={180} height={180} />
            <div>
              <h2 id="founder-title" className="h2">Who is behind Dawnova.</h2>
              <blockquote>
                &quot;Honest sellers lose buyers because they can&apos;t prove they&apos;re honest. Dawnova gives every sale a receipt that can be checked, so the good ones finally stand out.&quot;
              </blockquote>
              <p className="founder__cite">Habeeb Ayodeji Sina-Omigbule, Founder and CEO</p>
              <ul className="checks founder__facts">
                <li>Dawnova never holds your money. Paystack settles it straight to your bank.</li>
                <li>You can download or delete all your records, any time.</li>
                <li>A real person answers on WhatsApp, 9am to 9pm.</li>
              </ul>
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
              <h2 id="join-title" className="display">Be one of the founding 100.</h2>
              <p className="lead">The beta opens in March 2027. Founding businesses get Pro free for the whole beta, until the end of May, and a founding badge on their Proven profile, in return for honest feedback.</p>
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
