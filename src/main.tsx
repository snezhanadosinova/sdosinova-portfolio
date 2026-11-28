import { startAnalytics } from './analytics'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
 import './styles.css'
import './designs.css'

const root = document.getElementById('root')

if (!root) throw new Error('App root is missing')

const site = (
  <StrictMode>
    <App />
  </StrictMode>
)

if (root.hasChildNodes()) {
  hydrateRoot(root, site)
} else {
  createRoot(root).render(site)
}

startAnalytics()
