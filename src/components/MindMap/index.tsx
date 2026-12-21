import { useState } from 'react'
import { Link } from 'react-router-dom'
import './style.css'

const branches = [
  { id: 'impacto', number: '01', title: 'Impacto', keyword: 'Tríade CIA', detail: 'Avaliar quais ativos e propriedades foram afetados. No caso C&M, a movimentação não autorizada afeta a integridade; a contenção afetou a disponibilidade. Exposição de credenciais não comprova vazamento amplo.', path: '/casos/cm-software', link: 'Ler os achados do caso' },
  { id: 'ameaca', number: '02', title: 'Comportamento', keyword: 'MITRE ATT&CK', detail: 'Classificar comportamentos descritos em fontes públicas. Os códigos T1650, T1078 e T1657 organizam a análise, mas não substituem evidências nem confirmam uma sequência técnica.', path: '/casos/cm-software', link: 'Ver mapeamento ATT&CK' },
  { id: 'controles', number: '03', title: 'Controles', keyword: 'NIST CSF 2.0', detail: 'Priorizar três ações: proteger operações de alto risco com aprovação independente, detectar desvios correlacionando sinais e governar a resposta com responsabilidades definidas.', path: '/casos/cm-software', link: 'Ver as recomendações' },
  { id: 'triagem', number: '04', title: 'Triagem', keyword: 'Laboratório SOC', detail: 'Registrar o alerta, conferir a qualidade dos sinais, considerar falsos positivos e escalar com evidências. O laboratório aplica esse raciocínio a um cenário fictício.', path: '/laboratorio/triagem', link: 'Abrir o laboratório' },
] as const

export default function MindMap() {
  const [selected, setSelected] = useState<(typeof branches)[number]['id']>('impacto')
  const branch = branches.find(item => item.id === selected) ?? branches[0]
  return <>
    <div className="mind-graph" role="group" aria-label="Ramos do mapa mental">
      <svg className="mind-lines" viewBox="0 0 900 320" preserveAspectRatio="none" aria-hidden="true">
        <path className="line-impacto" d="M450 160 C320 160 330 80 175 80" />
        <path className="line-ameaca" d="M450 160 C580 160 570 80 725 80" />
        <path className="line-controles" d="M450 160 C320 160 330 240 175 240" />
        <path className="line-triagem" d="M450 160 C580 160 570 240 725 240" />
      </svg>
      <div className="mind-hub"><span>BLUE TEAM</span><strong>Do alerta<br /> à decisão</strong></div>
      {branches.map(item => <button key={item.id} className={'mind-node node-' + item.id} type="button"
        aria-pressed={selected === item.id} aria-controls="mind-detail" onClick={() => setSelected(item.id)}>
        <span className="node-number">{item.number} / {item.keyword}</span><strong>{item.title}</strong>
      </button>)}
    </div>
    <div className={'mind-detail detail-' + branch.id} id="mind-detail">
      <div aria-live="polite"><p className="eyebrow">{branch.number} / {branch.keyword}</p><h2>{branch.title}</h2><p>{branch.detail}</p></div>
      <Link className="button button-secondary" to={branch.path}>{branch.link} <span aria-hidden="true">→</span></Link>
    </div>
  </>
}
