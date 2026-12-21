import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import './style.css'

export default function Shell() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  useEffect(() => {
    document.title = (pathname === '/' ? 'Portfólio Blue Team' : pathname === '/glossario' ? 'Glossário' : pathname === '/mapa-mental' ? 'Mapa mental' : pathname.startsWith('/casos/') ? 'Caso C&M Software' : pathname.startsWith('/laboratorio/') ? 'Triagem SOC' : 'Página não encontrada') + ' | Samuel Almeida'
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])
  return <>
    <a href="#conteudo" className="skip-link" onClick={event => { event.preventDefault(); main.current?.focus() }}>Pular para o conteúdo</a>
    <header className="site-header"><div className="wrap header-inner">
      <Link className="brand" to="/" aria-label="Samuel Almeida, início"><span>SA</span> <b>Samuel Almeida</b></Link>
      <nav aria-label="Principal">
        <NavLink to="/" end>Início</NavLink>
        <NavLink to="/casos/cm-software">Caso C&M</NavLink>
        <NavLink to="/laboratorio/triagem">Laboratório</NavLink>
        <NavLink to="/mapa-mental">Mapa mental</NavLink>
        <NavLink to="/glossario">Glossário</NavLink>
      </nav>
    </div></header>
    <main id="conteudo" ref={main} tabIndex={-1} className="wrap"><Outlet /></main>
    <footer className="site-footer"><div className="wrap footer-inner"><span>Samuel Almeida · Portfólio educacional</span><a href="https://github.com/SamuelWSGIT/portfolio-ciberseguranca">Repositório →</a></div></footer>
  </>
}
