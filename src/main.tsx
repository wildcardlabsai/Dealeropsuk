import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Pages are prerendered at build time; hydrate when markup is present.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
