import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const root = document.getElementById('root')
const path = root.dataset.path ?? location.pathname.slice(1)
const app = <App path={path} />
if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  const ar = path.startsWith('ar/')
  document.documentElement.lang = ar ? 'ar' : 'en'
  document.documentElement.dir = ar ? 'rtl' : 'ltr'
  createRoot(root).render(app)
}
