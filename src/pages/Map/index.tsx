import { Link } from 'react-router-dom'
import MindMap from '../../components/MindMap'
import './style.css'

export default function Map() {
  return <section className="map-page view" aria-labelledby="map-title">
    <Link className="back" to="/">← Voltar ao portfólio</Link>
    <p className="eyebrow">GUIA VISUAL / BLUE TEAM</p>
    <h1 id="map-title">Mapa mental</h1>
    <p className="section-intro">Escolha um ramo para ver como o estudo conecta impacto, comportamento, controles e triagem.</p>
    <MindMap />
  </section>
}
