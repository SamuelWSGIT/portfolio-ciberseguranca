import { useSearchParams, Link } from 'react-router-dom'
import { searchGlossary, type GlossaryTerm } from '../../data/glossary'
import './style.css'

const categories: GlossaryTerm['category'][] = ['Fundamentos', 'Operações de SOC', 'Análise e controles']

export default function Glossary() {
  const [params, setParams] = useSearchParams()
  const query = (params.get('q') ?? '').slice(0, 100)
  const results = searchGlossary(query)
  const search = (value: string) => setParams(value ? { q: value } : {}, { replace: true })
  return <section className="glossary-page view" aria-labelledby="glossary-title">
    <Link className="back" to="/">← Voltar ao portfólio</Link>
    <p className="eyebrow">GUIA DE LEITURA / CIBERSEGURANÇA</p>
    <h1 id="glossary-title">Glossário</h1>
    <p className="section-intro">Siglas e termos do portfólio em linguagem simples, com exemplos do estudo e do laboratório.</p>
    <div className="glossary-search" role="search" aria-label="Buscar no glossário">
      <input id="glossary-query" type="search" aria-label="Buscar termo ou sigla" placeholder="Buscar termo ou sigla, ex.: SOC, CVE, alerta" value={query} maxLength={100}
        onChange={event => search(event.currentTarget.value)} />
    </div>
    <p className="glossary-count" role="status">{results.length === 1 ? '1 termo encontrado' : results.length + ' termos encontrados'}</p>
    {results.length === 0 && <p className="glossary-empty">Nenhum termo encontrado. Tente uma palavra mais curta ou outra sigla.</p>}
    {categories.map((category, index) => {
      const terms = results.filter(term => term.category === category)
      return terms.length > 0 && <section className={'glossary-group glossary-group-' + index} aria-labelledby={'glossary-category-' + index} key={category}>
        <h2 id={'glossary-category-' + index}>{category}</h2>
        <dl className="glossary-grid">{terms.map(term => <div className="glossary-term" key={term.name}>
          <dt>{term.name}</dt>
          <dd>{term.meaning}</dd>
          <dd className="glossary-example"><strong>Na prática:</strong> {term.example}</dd>
          {term.source && <dd><a className="glossary-source" href={term.source}>Fonte oficial <span aria-hidden="true">→</span></a></dd>}
        </div>)}</dl>
      </section>
    })}
  </section>
}
