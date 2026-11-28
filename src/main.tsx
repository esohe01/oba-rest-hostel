import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './styles/global.css'
import './styles/homepage.css'
import './styles/redesign.css'
import '@fontsource-variable/bodoni-moda/wght.css'
import '@fontsource-variable/montserrat/wght.css'
import './styles/typography.css'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
