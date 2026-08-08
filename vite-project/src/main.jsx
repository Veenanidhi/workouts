import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import pic from './assets/hero.png'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    {/* <img src={pic} alt="Hero Image"></img> */}
    <Footer/>
    <App/>
  </StrictMode>,
)
