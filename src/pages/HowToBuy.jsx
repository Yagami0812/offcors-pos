import Layout from '../components/Layout.jsx'

const steps = [
  { n: 1, title: 'Pay $155', text: 'Use the Wise button on this page. You can pay with card, GCash, Maya or bank transfer. Pay only through the link on this page.' },
  { n: 2, title: 'Send your receipt', text: 'Email your payment receipt to offcors.official@gmail.com.' },
  { n: 3, title: 'We check your payment', text: 'We confirm that the payment arrived and the amount is correct. We email you if anything is missing.' },
  { n: 4, title: 'Install and activate', text: 'After we confirm your payment, we send you the app file and a license key for your device. Open the app, enter the key, and set up your business.' },
]

export default function HowToBuy() {
  return (
    <Layout>
      <section className="how" id="how">
        <div className="wrap">
          <h1>How to buy</h1>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="step-num">{s.n}</span>
                <div>
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="buy" id="buy">
        <div className="wrap buy-inner">
          <div className="price-card">
            <p className="eyebrow">One-time payment</p>
            <p className="price">$155</p>
            <p className="price-note">Per device. One license key for one device. No monthly fee.</p>
          <a className="btn btn-primary btn-wide" href="https://wise.com/pay/r/xtTG-8Sf83ALuag" target="_blank" rel="noopener noreferrer">Pay $155 with Wise</a>
            <p className="price-small">After payment, email your receipt to <a href="mailto:offcors.official@gmail.com">offcors.official@gmail.com</a>. We check the payment before we send your license key.</p>
          </div>
          <div className="buy-info">
            <h2>Good to know</h2>
            <ul className="check-list">
              <li>One key works on one device. A new device needs a new key.</li>
              <li>We send the license key only after we confirm your payment.</li>
              <li>Pay only through the Wise button on this page. We do not accept payment to any other link or account.</li>
              <li>Your sales data stays on your phone. We do not collect it.</li>
              <li>Updates are sent by email when we fix bugs.</li>
              <li>The app works fully offline after setup.</li>
              <li>Questions before you buy? Email <a href="mailto:offcors.official@gmail.com">offcors.official@gmail.com</a>.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="faq" id="questions">
        <div className="wrap">
          <h1>Questions before you buy?</h1>
          <p className="section-lead">Email us and we reply by email.</p>
          <p><a className="btn btn-ghost" href="mailto:offcors.official@gmail.com?subject=Question%20before%20buying%20OFFCORS">Email a question</a></p>
        </div>
      </section>

      <section className="buy" id="updates">
        <div className="wrap buy-inner">
          <div className="price-card">
            <p className="eyebrow">Get updates</p>
            <p className="price-note">New features and fixes by email. No spam.</p>
            <a className="btn btn-primary btn-wide" href="mailto:offcors.official@gmail.com?subject=Join%20OFFCORS%20updates">Join by email</a>
          </div>
          <div className="buy-info">
            <h2>Early access</h2>
            <p className="section-lead">Be one of the first carinderias to use OFFCORS. Email us and we will add you to the list.</p>
          </div>
        </div>
      </section>
    </Layout>
  )
}
