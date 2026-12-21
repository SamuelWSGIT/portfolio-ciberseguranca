import { Link } from 'react-router-dom'
import { glossaryPath } from '../../data/glossary'
import './style.css'

export default function GlossaryLinks({ terms }: { terms: readonly string[] }) {
  return <aside className="glossary-links" aria-label="Termos deste conteúdo">
    <p><strong>Termos deste conteúdo</strong> <Link to={glossaryPath()}>Ver glossário completo →</Link></p>
    <ul>{terms.map(term => <li key={term}><Link to={glossaryPath(term)}>{term}</Link></li>)}</ul>
  </aside>
}
