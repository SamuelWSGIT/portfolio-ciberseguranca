import { Link } from 'react-router-dom'
import './style.css'

type Props = { path: string; label: string; title: string; description: string; tags: string[]; image: string; tone?: 'cool' }

export default function CaseCard({ path, label, title, description, tags, image, tone }: Props) {
  return <Link to={path} className={tone ? 'case-card case-card-cool' : 'case-card'}>
    <img src={image} alt="" width={680} height={330} loading="lazy" decoding="async" />
    <div className="case-card-copy">
      <span className="eyebrow">{label}</span>
      <h3>{title} <span aria-hidden="true">→</span></h3>
      <p>{description}</p>
      <ul className="chips" aria-label="Habilidades">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
    </div>
  </Link>
}
