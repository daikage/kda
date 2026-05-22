import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './kda.css' // NEW: KDA theme & components styling
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
