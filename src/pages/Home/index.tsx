import { Link } from 'react-router-dom'
import CaseCard from '../../components/CaseCard'
import portrait from '../../assets/samuel-soc.webp'
import caseArt from '../../assets/case.svg'
import labArt from '../../assets/lab.svg'
import './style.css'

export default function Home() {
  return <div className="view home">
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker"><span className="status-dot" /> PORTFÓLIO DE CIBERSEGURANÇA</p>
        <h1 id="hero-title">Do alerta<br /> à <em>decisão.</em></h1>
        <p className="hero-lead">Sou <strong>Samuel Almeida</strong>. Trago experiência em suporte de TI e estudo como investigar sinais, priorizar riscos e responder a incidentes em um SOC.</p>
        <div className="hero-actions">
          <Link className="button" to="/casos/cm-software">Ler o estudo de caso <span aria-hidden="true">→</span></Link>
          <Link className="button button-secondary" to="/mapa-mental">Explorar mapa mental <span aria-hidden="true">→</span></Link>
        </div>
        <ul className="skill-strip" aria-label="Temas de estudo"><li>Blue Team</li><li>Triagem SOC</li><li>Gestão de riscos</li></ul>
      </div>
      <figure className="hero-portrait">
        <div className="portrait-frame"><img src={portrait} alt="Retrato de Samuel Almeida em um ambiente de operações de segurança ilustrativo" width={840} height={1120} fetchPriority="high" /></div>
        <figcaption><span className="portrait-led" /><span><b>Samuel Almeida</b><small>Em formação · Analista de SOC / Alura</small></span></figcaption>
      </figure>
    </section>
    <section className="work" aria-labelledby="work-title">
      <p className="eyebrow"><span>01</span> / EVIDÊNCIAS DE APRENDIZADO</p>
      <h2 id="work-title">Projetos e estudos</h2>
      <p className="section-intro">Do caso público à prática simulada: veja como organizo evidências e justifico decisões.</p>
      <div className="cards">
        <CaseCard label="01 / CASO PÚBLICO" title="Incidente C&M Software" description="Relatório para gestores que distingue fatos reportados, inferências e lacunas." path="/casos/cm-software" tags={['MITRE ATT&CK', 'NIST CSF 2.0', 'Tríade CIA']} image={caseArt} />
        <CaseCard label="02 / CENÁRIO SINTÉTICO" title="Triagem de SOC" description="Roteiro para validar um alerta de fraude, considerar falsos positivos e decidir quando escalar." path="/laboratorio/triagem" tags={['Triagem', 'Resposta', 'Evidências']} image={labArt} tone="cool" />
      </div>
    </section>
    <section className="map-callout" aria-labelledby="map-callout-title">
      <div><p className="eyebrow"><span>02</span> / VISÃO GERAL</p><h2 id="map-callout-title">Como tudo se conecta</h2><p>Explore a relação entre impacto, MITRE ATT&CK, controles do NIST e decisões de triagem.</p><Link className="button button-secondary" to="/mapa-mental">Abrir mapa interativo <span aria-hidden="true">→</span></Link></div>
      <div className="mini-map" aria-hidden="true"><i /><i /><i /><i /><b>SOC</b></div>
    </section>
    <section className="method"><p className="eyebrow"><span>03</span> / LIMITE DO TRABALHO</p><h2>Defesa com evidências.</h2><p>As peças usam fontes públicas e exemplos sintéticos. O foco é explicar o raciocínio defensivo: o que verificar, quando escalar e quais controles priorizar.</p><Link className="button button-secondary" to="/glossario">Consultar glossário <span aria-hidden="true">→</span></Link></section>
  </div>
}
