'use client'

import { useState } from 'react'

// A working demo of what buyers will do with a real Seal: type the code from a
// receipt and see what Dawnova confirmed. Only the example code below "exists";
// anything else shows the not-found state, which is the honest answer.
const EXAMPLE = 'DNV-7K2Q-91'

type Result = 'idle' | 'checking' | 'found' | 'missing'

export default function ReceiptChecker() {
  const [code, setCode] = useState('')
  const [result, setResult] = useState<Result>('idle')

  function check(value: string) {
    const v = value.trim().toUpperCase()
    if (!v) return
    setResult('checking')
    window.setTimeout(() => setResult(v === EXAMPLE ? 'found' : 'missing'), 650)
  }

  return (
    <div className="checker">
      <form
        className="checker__form"
        onSubmit={(e) => {
          e.preventDefault()
          check(code)
        }}
      >
        <label htmlFor="receipt-code" className="checker__label">Receipt code</label>
        <div className="checker__row">
          <input
            id="receipt-code"
            className="checker__input"
            value={code}
            onChange={(e) => {
              setCode(e.target.value)
              setResult('idle')
            }}
            placeholder="DNV-XXXX-XX"
            autoComplete="off"
            spellCheck={false}
            maxLength={16}
          />
          <button type="submit" className="btn btn--light">Check</button>
        </div>
        <button type="button" className="checker__try" onClick={() => { setCode(EXAMPLE); check(EXAMPLE) }}>
          Try the example code {EXAMPLE}
        </button>
      </form>

      <div className="checker__out" role="status" aria-live="polite">
        {result === 'idle' && <p className="checker__hint">Every sealed receipt has a code and a QR. Anyone can check it here.</p>}
        {result === 'checking' && <p className="checker__hint">Checking with Dawnova…</p>}
        {result === 'missing' && (
          <div className="verdict verdict--no">
            <p className="verdict__title">No sealed payment found</p>
            <p>This code does not match a payment Dawnova confirmed. Ask the seller to send the receipt link from Dawnova, not a screenshot.</p>
          </div>
        )}
        {result === 'found' && (
          <div className="verdict verdict--yes">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="verdict__seal" src="/brand/seal.svg" alt="" width={88} height={88} />
            <div>
              <p className="verdict__title">Sealed. Payment confirmed.</p>
              <dl className="verdict__meta">
                <dt>Paid to</dt><dd>Ada&apos;s Kitchen</dd>
                <dt>Amount</dt><dd>₦35,500</dd>
                <dt>For</dt><dd>Jollof rice tray and 2 more</dd>
                <dt>Paid on</dt><dd>12 Mar 2027, 10:42, by bank transfer</dd>
              </dl>
              <p className="verdict__note">Example only. Real checks open in March 2027.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
