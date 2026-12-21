import { Link } from 'react-router-dom'
import CaseCard from '../../components/CaseCard'
import './style.css'
export default function Home(){
  return <div className="view">
    <section className="hero">
      <div><p className="eyebrow">PORTFÓLIO / BLUE TEAM</p><h1>Do alerta à <em>decisão.</em></h1><p className="hero-lead">Sou Samuel Almeida. Trago experiência em suporte de TI e estudo como investigar sinais, priorizar riscos e responder a incidentes em um SOC.</p>
      <Link className="button" to="/casos/cm-software">Ler o estudo de caso <span aria-hidden="true">→</span></Link></div>
      <aside className="signal" aria-label="Áreas do portfólio"><p className="eyebrow"><span className="dot"/> CAMPO DE ESTUDO</p><dl><div><dt>01</dt><dd>Análise de incidentes</dd></div><div><dt>02</dt><dd>Triagem de alertas</dd></div><div><dt>03</dt><dd>Gestão de riscos</dd></div></dl><p>Formação Analista de SOC · Alura</p></aside>
    </section>
    <section className="work" aria-labelledby="work-title"><p className="eyebrow">EVIDÊNCIAS DE APRENDIZADO</p><h2 id="work-title">Projetos e estudos</h2>
    <div className="cards"><CaseCard label="01 / CASO PÚBLICO" title="Incidente C&M Software" description="Um relatório para gestores que distingue fatos reportados, inferências e lacunas." path="/casos/cm-software" tags={['MITRE ATT&CK','NIST CSF 2.0','Tríade CIA']}/><CaseCard label="02 / CENÁRIO SINTÉTICO" title="Triagem de SOC" description="Um roteiro para validar um alerta de fraude, considerar falsos positivos e decidir quando escalar." path="/laboratorio/triagem" tags={['Triagem','Resposta','Evidências']}/></div></section>
    <section className="method"><p className="eyebrow">LIMITE DO TRABALHO</p><h2>Defesa com evidências.</h2><p>As peças usam fontes públicas e exemplos sintéticos. O foco é explicar o raciocínio defensivo: o que verificar, quando escalar e quais controles priorizar.</p></section>
  </div>
}
