import { useState } from 'react'
import { ArrowUpRight, Menu, Radio, X } from 'lucide-react'

const links = [
  { href: '#solutions', label: 'Решения' },
  { href: '#approach', label: 'Подход' },
  { href: '#contact', label: 'Контакты' },
]

function Brand() {
  return <span className="brand"><span className="brand-mark"><Radio size={19} strokeWidth={2.3} /></span><span>techwave<span className="brand-period">.</span></span></span>
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a href="#top" aria-label="TechWave — на главную"><Brand /></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Основная навигация">
        {links.map((link) => <a href={link.href} key={link.href} onClick={closeMenu}>{link.label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Обсудить задачу <ArrowUpRight size={15} /></a>
      </nav>
    </header>
  )
}
