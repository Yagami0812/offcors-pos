import Layout from '../components/Layout.jsx'

const features = [
  { title: 'Point of sale', text: 'Menu with categories and search. Orders, tables, held orders, split payments and change.' },
  { title: 'Receipts', text: 'Receipt preview and reprint. Void and refund records with manager approval.' },
  { title: 'Sales reports', text: 'Daily sales, best products, payments, expenses and voids. Export to a password-protected Excel file.' },
  { title: 'Stock and recipes', text: 'Ingredients, stock movements and recipe versions. Stock goes down when you sell.' },
  { title: 'Staff and roles', text: 'PIN sign in for owner, manager, cashier, kitchen and inventory. Each role sees only its work.' },
  { title: 'Backup and restore', text: 'Encrypted backup files. Move your data to a new phone yourself.' },
]

export default function Features() {
  return (
    <Layout>
      <section className="features" id="features">
        <div className="wrap">
          <h1>Everything a small stall needs</h1>
          <p className="section-lead">No internet. No account. No monthly bill.</p>
          <ul className="feature-grid">
            {features.map((f) => (
              <li key={f.title}>
                <h2>{f.title}</h2>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Layout>
  )
}
