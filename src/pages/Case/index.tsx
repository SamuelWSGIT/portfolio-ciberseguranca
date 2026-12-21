import { Link } from 'react-router-dom'
import Markdown, { defaultUrlTransform } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import report from '../../../01-analise-incidente-cm/README.md?raw'
import triage from '../../../01-analise-incidente-cm/triagem-soc.md?raw'
import layer from '../../../01-analise-incidente-cm/attack-layer.json?url'
import matrix from '../../../01-analise-incidente-cm/attack-matriz.png'
import GlossaryLinks from '../../components/GlossaryLinks'
import caseArt from '../../assets/case.svg'
import labArt from '../../assets/lab.svg'
import './style.css'

export default function Case({ lab = false }: { lab?: boolean }) {
  return <article className="article view">
    <Link className="back" to="/">← Voltar ao portfólio</Link>
    <p className="eyebrow">{lab ? '02 / CENÁRIO SINTÉTICO' : '01 / ESTUDO DE CASO'}</p>
    <img className="article-banner" src={lab ? labArt : caseArt} alt="" width={680} height={330} />
    <GlossaryLinks terms={lab ? ['SOC', 'Triagem', 'Alerta', 'Falso positivo', 'Contenção'] : ['Tríade CIA', 'MITRE ATT&CK', 'NIST CSF 2.0', 'Credencial legítima', 'CVE']} />
    <Markdown skipHtml remarkPlugins={[remarkGfm]} urlTransform={(url, key) => {
      if (key === 'src') return url === 'attack-matriz.png' ? matrix : ''
      if (url === 'triagem-soc.md') return '#/laboratorio/triagem'
      return url.startsWith('https://') ? defaultUrlTransform(url) : ''
    }} components={{
      table: ({children}) => <div className="table-scroll" role="region" aria-label="Tabela do estudo" tabIndex={0}><table>{children}</table></div>,
      img: ({src, alt}) => src ? <img src={src} alt={alt ?? ''} width={1320} height={470} loading="lazy" /> : null,
    }}>{lab ? triage : report}</Markdown>
    <p className="map-return"><Link to="/mapa-mental">Explorar o mapa mental →</Link></p>
    {!lab && <p className="resources"><a className="button" href={layer} download="attack-layer.json">Baixar camada ATT&CK ↓</a> <a href="https://mitre-attack.github.io/attack-navigator/">Abrir Navigator →</a></p>}
  </article>
}
