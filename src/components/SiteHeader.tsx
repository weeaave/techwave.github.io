import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Brand } from './Brand'

const links = [
  { href: '#solutions', label: 'Решения' },
  { href: '#approach', label: 'Подход' },
  { href: '#contact', label: 'Контакты' },
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a href="#top" aria-label="TechWave — на главную">
        <Brand />
      </a>

      <button
        type="button"
        className="menu-toggle"
        aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
        aria-expanded={menuOpen}
        aria-controls="primary-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav id="primary-nav" className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Основная навигация">
        {links.map(({ href, label }) => (
          <a key={href} href={href} onClick={closeMenu}>
            {label}
          </a>
        ))}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>
          Обсудить задачу
          <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  )
}
