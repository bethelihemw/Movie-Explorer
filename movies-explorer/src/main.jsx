import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // ✅ ADD THIS
import './index.css'
import { WatchlistProvider } from "./context/WatchlistContext";
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WatchlistProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </WatchlistProvider>
  </StrictMode>,
)