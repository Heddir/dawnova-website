'use client'

import { useId, useState } from 'react'

// Shows what Dawnova itself charges, using the Pricing v2.0 rules:
// Free = 0.5% per checkout order, capped at ₦500 an order and ₦7,500 a month. Pro = ₦7,500 a month, 0%.
// Paystack's own fee is the same on both plans and is shown separately.
const naira = (n: number) => '₦' + Math.round(n).toLocaleString('en-NG')

function paystackFee(order: number) {
  const fee = order * 0.015 + (order >= 2500 ? 100 : 0)
  return Math.min(fee, 2000)
}

export default function FeeCalculator() {
  const [orders, setOrders] = useState(60)
  const [avg, setAvg] = useState(10000)
  const ordersId = useId()
  const avgId = useId()

  const volume = orders * avg
  const pro = 7500
  // The monthly cap: Free never costs more than Pro.
  const free = Math.min(orders * Math.min(avg * 0.005, 500), pro)
  const capped = free === pro
  const paystack = orders * paystackFee(avg)
  const best = free < pro ? 'Free' : 'Pro'

  return (
    <div className="calc">
      <div className="calc__inputs">
        <div className="calc__field">
          <div className="calc__labelrow">
            <label htmlFor={ordersId}>Orders paid through Dawnova each month</label>
            <output htmlFor={ordersId} className="calc__val">{orders}</output>
          </div>
          <input id={ordersId} type="range" min={5} max={400} step={5} value={orders} onChange={(e) => setOrders(Number(e.target.value))} />
        </div>
        <div className="calc__field">
          <div className="calc__labelrow">
            <label htmlFor={avgId}>Average order</label>
            <output htmlFor={avgId} className="calc__val">{naira(avg)}</output>
          </div>
          <input id={avgId} type="range" min={2000} max={100000} step={1000} value={avg} onChange={(e) => setAvg(Number(e.target.value))} />
        </div>
        <p className="calc__volume">That is {naira(volume)} a month through checkout.</p>
      </div>

      <div className="calc__results" aria-live="polite">
        <div className={`calc__plan${best === 'Free' ? ' is-best' : ''}`}>
          <p className="calc__name">Free {best === 'Free' && <span className="calc__tag">Cheaper for you</span>}</p>
          <p className="calc__cost">{naira(free)}<small>{capped ? ' a month, the cap. Pro adds more for the same.' : ' Dawnova fee a month'}</small></p>
        </div>
        <div className={`calc__plan${best === 'Pro' ? ' is-best' : ''}`}>
          <p className="calc__name">Pro {best === 'Pro' && <span className="calc__tag">{capped ? 'Same price, more tools' : 'Cheaper for you'}</span>}</p>
          <p className="calc__cost">{naira(pro)}<small> a month, no fee</small></p>
        </div>
        <p className="calc__paystack">Paystack&apos;s own fee on either plan: about {naira(paystack)} a month. It goes to Paystack, not Dawnova.</p>
      </div>
    </div>
  )
}
