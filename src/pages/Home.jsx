import Layout from '../components/Layout.jsx'

export default function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Offline POS for Android</p>
            <h1>Run your food business.<br /><span className="accent">Even with no internet.</span></h1>
            <p className="lead">
              OFFCORS lets your carinderia, silog house or small restaurant take orders, print receipts,
              track stock and see daily sales. All data stays on your phone.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="/how-to-buy">Buy OFFCORS — $159</a>
              <a className="btn btn-ghost" href="/features">See what it does</a>
            </div>
          </div>
          <div className="hero-card" aria-hidden="true">
            <img src="/assets/logo-mark.png" alt="" width="160" height="160" />
            <div className="hero-card-lines">
              <span></span><span></span><span></span>
            </div>
            <p className="hero-card-note">Works on one phone. No monthly fee.</p>
          </div>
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
