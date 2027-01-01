import Layout from '../components/Layout.jsx'

const updates = [
  { date: '2027-01-01', title: 'Website rebuild', text: 'Rebuilt the site with React and indexable pages. Added prerendered content for search engines.' },
]

export default function Changelog() {
  return (
    <Layout>
      <section className="faq" id="changelog">
        <div className="wrap">
          <h1>Updates</h1>
          <p className="section-lead">Recent changes to OFFCORS.</p>
          <div className="faq-list">
            {updates.map((u) => (
              <div className="faq-item" key={u.date}>
                <p className="eyebrow">{u.date}</p>
                <h2>{u.title}</h2>
                <p>{u.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}