import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Route, Routes } from 'react-router-dom'
import Shell from './components/Shell'
import Home from './pages/Home'
import Case from './pages/Case'
import Map from './pages/Map'
import NotFound from './pages/NotFound'
import './styles.css'

const root = document.getElementById('root')
if (!root) throw new Error('Elemento raiz ausente.')
createRoot(root).render(<StrictMode><HashRouter><Routes>
  <Route element={<Shell />}>
    <Route index element={<Home />} />
    <Route path="casos/cm-software" element={<Case />} />
    <Route path="laboratorio/triagem" element={<Case lab />} />
    <Route path="mapa-mental" element={<Map />} />
    <Route path="*" element={<NotFound />} />
  </Route>
</Routes></HashRouter></StrictMode>)
