import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

const redirectPath = new URLSearchParams(window.location.search).get('__fare_path')
if (
  window.location.pathname === import.meta.env.BASE_URL &&
  redirectPath?.startsWith(import.meta.env.BASE_URL)
) {
  window.history.replaceState(null, '', redirectPath)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
