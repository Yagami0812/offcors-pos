import Layout from '../components/Layout.jsx'

export default function Terms() {
  return (
    <Layout>
      <section className="how" id="terms">
        <div className="wrap">
          <h1>Terms and support</h1>
          <p className="section-lead">What you get when you buy OFFCORS.</p>

          <h2>License</h2>
          <ul className="check-list">
            <li>One license key works on one device only.</li>
            <li>A new device needs a new key.</li>
            <li>The key is sent only after we confirm your payment.</li>
            <li>Do not share or resell your key.</li>
          </ul>

          <h2>Support</h2>
          <p>We reply by email. Send questions to <a href="mailto:offcors.official@gmail.com">offcors.official@gmail.com</a>.</p>

          <h2>Updates</h2>
          <p>Updates are sent by email when we fix bugs.</p>

          <h2>Payment problems</h2>
          <p>If your payment fails or is duplicated, email your receipt and we will resolve it.</p>

          <h2>Privacy</h2>
          <p>Your sales data stays on your phone. We do not collect it. We only use your email and payment receipt to deliver your license key.</p>
        </div>
      </section>
    </Layout>
  )
}