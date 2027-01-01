import Layout from '../components/Layout.jsx'

export default function TLHome() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Offline POS para sa mobile at tablet</p>
            <h1>Patakbuhin ang negosyo.<br /><span className="accent">OFFLINE.</span></h1>
            <p className="lead">
              Ang OFFCORS ay tumutulong sa pagkuha ng order, pag-print ng resibo, pagsubaybay ng stock, at pagtingin ng pang-araw-araw na benta. Lahat ng data ay nasa telepono mo.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="/how-to-buy">Bumili ng OFFCORS — $155</a>
              <a className="btn btn-ghost" href="/features">Tingnan ang ginagawa nito</a>
            </div>
          </div>
          <div className="hero-card" aria-hidden="true">
            <img src="/assets/logo-mark.png" alt="" width="160" height="160" loading="lazy" decoding="async" />
            <p className="hero-card-note">Gumagana sa isang telepono. Walang buwanang bayad.</p>
          </div>
        </div>
      </section>

      <section className="buy" id="buy">
        <div className="wrap buy-inner">
          <div className="price-card">
            <p className="eyebrow">Isang beses na bayad</p>
            <p className="price">$155</p>
            <p className="price-note">Bawat device. Isang license key para sa isang device. Walang buwanang bayad.</p>
            <a className="btn btn-primary btn-wide" href="https://wise.com/pay/r/xtTG-8Sf83ALuag" target="_blank" rel="noopener noreferrer">Magbayad ng $155 gamit ang Wise</a>
          </div>
          <div className="buy-info">
            <h2>Paalala</h2>
            <ul className="check-list">
              <li>Isang key, isang device. Kailangan ng bagong key para sa bagong device.</li>
              <li>Ipinapadala ang license key pagkatapos naming kumpirmahin ang bayad.</li>
              <li>Magbayad lamang gamit ang Wise button sa pahinang ito.</li>
              <li>Nasa telepono mo ang iyong data. Hindi namin kinokolekta.</li>
            </ul>
          </div>
        </div>
      </section>
    </Layout>
  )
}