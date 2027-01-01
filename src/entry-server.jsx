import { renderToString } from 'react-dom/server'
import Home from './pages/Home.jsx'
import Features from './pages/Features.jsx'
import HowToBuy from './pages/HowToBuy.jsx'
import FAQ from './pages/FAQ.jsx'

const pages = { home: Home, features: Features, 'how-to-buy': HowToBuy, faq: FAQ }

export function render(pageName) {
  const Page = pages[pageName] || Home
  return renderToString(<Page />)
}