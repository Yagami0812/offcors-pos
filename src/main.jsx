import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { hydrateRoot } from 'react-dom/client'
import Home from './pages/Home.jsx'
import Features from './pages/Features.jsx'
import HowToBuy from './pages/HowToBuy.jsx'
import FAQ from './pages/FAQ.jsx'

const pages = { home: Home, features: Features, 'how-to-buy': HowToBuy, faq: FAQ }

const rootEl = document.getElementById('root')
const name = rootEl?.dataset.page || 'home'
const Page = pages[name] || Home

const app = (
  <StrictMode>
    <Page />
  </StrictMode>
)

if (rootEl && rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, app)
} else {
  createRoot(rootEl).render(app)
}