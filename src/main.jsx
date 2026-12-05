import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import SmoothScroll from './landing/SmoothScroll.jsx'
import { BrowserRouter, Routes, Route } from "react-router";
import Kanzo from './projects/Kanzo'
import CarveGoods from './projects/CarveGoods'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SmoothScroll>
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/projects/kanzo" element={<Kanzo />} />
        <Route path="/projects/carve-goods" element={<CarveGoods />} />
      </Routes>
    </BrowserRouter>
    </SmoothScroll>
  </StrictMode>,
)
