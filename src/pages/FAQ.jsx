import Layout from '../components/Layout.jsx'

const faqs = [
  { q: 'Does OFFCORS work without internet?', a: 'Yes. Take orders, print receipts, track stock and see sales reports with no internet connection. All data stays on your phone.' },
  { q: 'Which device do I need?', a: 'Any Android device. OFFCORS is a point-of-sale app for businesses.' },
  { q: 'How much does OFFCORS cost?', a: '$155 one time for one device. One license key works on one device. There is no monthly fee.' },
  { q: 'How do I get the app and my license key?', a: 'Pay $155 through the Wise button on this page. Email your receipt to offcors.official@gmail.com. We check the payment, then send you the app file and a license key for your device.' },
  { q: 'Can I use one license on two devices?', a: 'No. One license key for one device only. A new device needs a new key.' },
]

export default function FAQ() {
  return (
    <Layout>
      <section className="faq" id="faq">
        <div className="wrap">
          <h1>Frequently asked questions</h1>
          <div className="faq-list">
            {faqs.map((f) => (
              <div className="faq-item" key={f.q}>
                <h2>{f.q}</h2>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}
