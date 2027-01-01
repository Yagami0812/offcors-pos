import Layout from '../components/Layout.jsx'

export default function NotFound() {
  return (
    <Layout>
      <section className="faq" id="not-found">
        <div className="wrap">
          <h1>Page not found</h1>
          <p className="section-lead">The page you asked for does not exist.</p>
          <p><a className="btn btn-primary" href="/">Go to home</a></p>
        </div>
      </section>
    </Layout>
  )
}