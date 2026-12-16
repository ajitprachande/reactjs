import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// import RegisterComponent from './components/register.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <RegisterComponent></RegisterComponent> */}
  </StrictMode>,
)
