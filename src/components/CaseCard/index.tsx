import { Link } from 'react-router-dom'
import './style.css'
type Props={path:string; label:string; title:string; description:string; tags:string[]}
export default function CaseCard({path,label,title,description,tags}:Props){
  return <Link to={path} className="case-card"><span className="eyebrow">{label}</span><h3>{title} <span aria-hidden="true">↗</span></h3><p>{description}</p><ul className="chips" aria-label="Habilidades">{tags.map(tag=><li key={tag}>{tag}</li>)}</ul></Link>
}
