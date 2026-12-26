import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

// Mount React once at the root supplied by index.html.
createRoot(window.root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
