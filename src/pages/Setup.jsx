import Layout from '../components/Layout.jsx'

const steps = [
  { n: 1, title: 'Install the app', text: 'Open the app file we sent you and install it on your Android device.' },
  { n: 2, title: 'Enter your license key', text: 'Open OFFCORS and enter the license key we sent to your email.' },
  { n: 3, title: 'Set up your business', text: 'Add your menu, prices, and staff PINs.' },
  { n: 4, title: 'Make a test sale', text: 'Take a test order, print a receipt, and check the daily report.' },
  { n: 5, title: 'Back up your data', text: 'Create an encrypted backup file and keep it in a safe place.' },
]

export default function Setup() {
  return (
    <Layout>
      <section className="how" id="setup">
        <div className="wrap">
          <h1>Getting started</h1>
          <p className="section-lead">Install OFFCORS and set up your business.</p>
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
          <p className="section-lead">Questions? Email <a href="mailto:offcors.official@gmail.com">offcors.official@gmail.com</a>.</p>
        </div>
      </section>
    </Layout>
  )
}