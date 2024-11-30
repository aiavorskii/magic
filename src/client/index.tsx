import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./style/index.scss"
import App from './App.jsx'

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)