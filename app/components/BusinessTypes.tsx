'use client'

import { useId, useRef, useState } from 'react'
import { Mark } from './brand'

// "Pick your business": one Dawnova, dressed for each kind of seller.
// Everything shown is an example; the status tag says honestly when each type arrives.
type Line = { label: string; value?: string; muted?: boolean }
type Kind = {
  key: string
  tab: string
  title: string
  line: string
  shop: string
  slug: string
  place: string
  rows: Line[]
  button: string
  tools: string[]
  when: 'beta' | 'later'
}

const KINDS: Kind[] = [
  {
    key: 'shops', tab: 'Shops', title: 'Fashion, beauty, gadgets, thrift',
    line: 'Send a link with sizes, colours and delivery. Stock counts itself down when a buyer pays.',
    shop: 'Tobi Thrift', slug: 'tobithrift', place: 'Surulere, Lagos',
    rows: [
      { label: 'Vintage denim jacket, L', value: '₦18,500' },
      { label: 'Linen two-piece, M', value: '₦24,000' },
      { label: 'Delivery, Surulere', value: '₦2,000' },
    ],
    button: 'Pay ₦44,500',
    tools: ['Products with sizes and colours', 'Stock that updates itself', 'Delivery fee by area', 'Status cards for WhatsApp'],
    when: 'beta',
  },
  {
    key: 'food', tab: 'Food', title: 'Home kitchens, bukas, cakes, restaurants',
    line: 'Share a menu, take pre-orders for a date, or put a QR on the table.',
    shop: "Ada's Kitchen", slug: 'adaskitchen', place: 'Yaba, Lagos',
    rows: [
      { label: 'Jollof rice tray, party size', value: '₦18,000' },
      { label: 'Small chops, 50 pieces', value: '₦12,000' },
      { label: 'Pick-up · Sat 14 Mar, 2pm', muted: true },
    ],
    button: 'Pre-order ₦30,000',
    tools: ['A menu with options and add-ons', 'Pre-orders for a set date', 'A QR code for the table or counter', 'Pick-up or delivery'],
    when: 'beta',
  },
  {
    key: 'digital', tab: 'Digital', title: 'Ebooks, courses, templates, tickets',
    line: 'The file or access code goes out the moment the bank confirms. No more "I have paid, send it".',
    shop: 'Kemi Writes', slug: 'kemiwrites', place: 'Abuja',
    rows: [
      { label: "The Freelancer's Pricing Guide (PDF)", value: '₦7,500' },
      { label: 'Sent to your email and WhatsApp', muted: true },
    ],
    button: 'Pay and get it · ₦7,500',
    tools: ['Files sent after payment, automatically', 'Discount codes for launches', 'A pay link for your bio', 'Sales by product'],
    when: 'beta',
  },
  {
    key: 'provisions', tab: 'Provisions', title: 'Provision stores, wholesale, market traders',
    line: 'Add many items fast, keep stock right, and see what each regular buys. Bulk prices and a who-owes-what list follow during 2027.',
    shop: 'Mama Chika Provisions', slug: 'mamachika', place: 'Ilorin',
    rows: [
      { label: 'Noodles, carton of 40', value: '₦14,800' },
      { label: 'Evaporated milk, 12 tins', value: '₦9,600' },
      { label: 'Sugar 1kg × 5', value: '₦7,000' },
    ],
    button: 'Pay ₦31,400',
    tools: ['Many items, quick to add', 'Stock that counts down, with low-stock alerts', 'Every customer and what they buy', 'Discount codes for regulars'],
    when: 'beta',
  },
  {
    key: 'services', tab: 'Services', title: 'Salons, barbers, tutors, repairs',
    line: 'Buyers pick a time and pay a deposit. No-shows stop costing you a whole morning.',
    shop: 'Glow by Funmi', slug: 'glowbyfunmi', place: 'Ikeja, Lagos',
    rows: [
      { label: 'Knotless braids, mid-back · 5 hrs', value: '₦25,000' },
      { label: 'Sat 14 Mar · 9:00am', muted: true },
      { label: 'Deposit now, rest at the salon', muted: true },
    ],
    button: 'Book with ₦5,000 deposit',
    tools: ['Services with price and time', 'Booking slots', 'Deposits that confirm themselves', 'Reminder links for WhatsApp'],
    when: 'later',
  },
  {
    key: 'stays', tab: 'Stays', title: 'Guest houses, small hotels, shortlets',
    line: 'Guests book dates and pay. The sealed receipt is what they show at the desk.',
    shop: 'Palm Court Guest House', slug: 'palmcourt', place: 'Bodija, Ibadan',
    rows: [
      { label: 'Deluxe room · 2 nights', value: '₦56,000' },
      { label: 'Check-in Fri 13 Mar, from 2pm', muted: true },
    ],
    button: 'Pay ₦56,000 and book',
    tools: ['Rooms and units with dates', 'Deposit or full payment', 'Check-in notes on the receipt', 'A Seal guests can show on arrival'],
    when: 'later',
  },
]

export default function BusinessTypes() {
  const [active, setActive] = useState(0)
  const base = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const k = KINDS[active]

  function onKey(e: React.KeyboardEvent) {
    const last = KINDS.length - 1
    let next = active
    if (e.key === 'ArrowRight') next = active === last ? 0 : active + 1
    else if (e.key === 'ArrowLeft') next = active === 0 ? last : active - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    else return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="kinds">
      <div className="kinds__tabs" role="tablist" aria-label="Type of business" onKeyDown={onKey}>
        {KINDS.map((x, n) => (
          <button
            key={x.key}
            ref={(el) => { tabs.current[n] = el }}
            role="tab"
            id={`${base}-tab-${x.key}`}
            aria-selected={n === active}
            aria-controls={`${base}-panel`}
            tabIndex={n === active ? 0 : -1}
            className="kinds__tab"
            onClick={() => setActive(n)}
          >
            {x.tab}
          </button>
        ))}
      </div>

      <div className="kinds__panel" role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${k.key}`} key={k.key}>
        <div className="kinds__copy">
          <p className={`kinds__when ${k.when === 'beta' ? 'is-beta' : ''}`}>{k.when === 'beta' ? 'In the beta, March 2027' : 'Coming during 2027'}</p>
          <h3>{k.title}</h3>
          <p className="kinds__line">{k.line}</p>
          <ul className="checks">
            {k.tools.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className="kinds__shared">Every type gets its own store page at dawnova.shop/yourname, plus checkout, the Seal, buyer confirmation, a Proven profile and sales that add up.</p>
        </div>
        <figure className="kinds__media">
          <div className="store">
            <div className="store__url"><span className="store__lock" aria-hidden="true" /><span>dawnova.shop/<b>{k.slug}</b></span></div>
            <div className="store__head">
              <div className="store__avatar" aria-hidden="true">{k.shop[0]}</div>
              <div>
                <p className="store__name">{k.shop}</p>
                <p className="store__meta"><Mark size={13} /> Proven seller · {k.place}</p>
              </div>
            </div>
            <div className="store__body">
              {k.rows.map((r) => (
                r.muted
                  ? <p key={r.label} className="screen__note">{r.label}</p>
                  : <div key={r.label} className="screen__line"><span>{r.label}</span><b>{r.value}</b></div>
              ))}
              <span className="screen__btn">{k.button}</span>
              <p className="screen__seal">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/brand/seal-mini.svg" alt="" width={18} height={18} /> Sealed receipt after payment</p>
            </div>
          </div>
          <figcaption className="example-tag">Example. Names and prices are illustrations.</figcaption>
        </figure>
      </div>
    </div>
  )
}
