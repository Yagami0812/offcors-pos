import Layout from '../components/Layout.jsx'

export default function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Offline POS for Mobile and Tablets</p>
            <h1>Run your business.<br /><span className="accent">OFFLINE.</span></h1>
            <p className="lead">
              OFFCORS lets your business take orders, print receipts,
              track stock and see daily sales. All data stays on your phone.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="/how-to-buy">Buy OFFCORS — $155</a>
              <a className="btn btn-ghost" href="/features">See what it does</a>
            </div>
          </div>
          <div className="hero-card" aria-hidden="true">
            <img src="/assets/logo-mark.png" alt="" width="160" height="160" loading="lazy" decoding="async" />
            <div className="hero-card-lines">
              <span></span><span></span><span></span>
            </div>
            <p className="hero-card-note">Works on one phone. No monthly fee.</p>
          </div>
        </div>
      </section>

      <section className="features" id="why">
        <div className="wrap">
          <h1>Why offline</h1>
          <p className="section-lead">Your sales do not stop when the internet stops.</p>
          <ul className="feature-grid">
            <li>
              <h2>Works anywhere</h2>
              <p>Take orders and print receipts with no signal and no Wi-Fi.</p>
            </li>
            <li>
              <h2>Your data stays yours</h2>
              <p>Sales, stock, and reports stay on your phone. We do not collect them.</p>
            </li>
            <li>
              <h2>One price</h2>
              <p>Pay once. No monthly fee and no account to keep.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="how" id="who">
        <div className="wrap">
          <h1>Who it is for</h1>
          <p className="section-lead">Small food businesses that want simple, reliable sales tracking.</p>
          <ul className="check-list">
            <li>Carinderias and turo-turo stalls.</li>
            <li>Small restaurants and cafes.</li>
            <li>Food carts and kiosks.</li>
            <li>Owners who want no monthly fees.</li>
          </ul>
        </div>
      </section>

      <section className="features" id="stories">
        <div className="wrap">
          <h1>Early users</h1>
          <p className="section-lead">We are collecting real stories from the first shops using OFFCORS. Want to be featured? Email us.</p>
          <p><a className="btn btn-ghost" href="mailto:offcors.official@gmail.com?subject=OFFCORS%20story">Share your story</a></p>
        </div>
      </section>

      <section className="demo" id="demo">
        <div className="wrap demo-inner">
          <div className="demo-copy">
            <p className="eyebrow">See it in action</p>
            <h2>A short tour of OFFCORS</h2>
            <p className="section-lead">Take an order, check out, print the receipt and see the daily sales report. All from one phone.</p>
          </div>
          <div className="demo-phone">
            <video controls playsInline preload="metadata" poster="/assets/offcors-demo-poster.jpg" width="540" height="960" aria-label="OFFCORS app demo video">
              <source src="/assets/offcors-demo.mp4" type="video/mp4" />
              Your browser cannot play this video.
            </video>
          </div>
        </div>
      </section>
    </Layout>
  )
}
