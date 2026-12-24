import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, type Variants } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { EASE_OUT } from '../lib/motion'
import { Brand } from './Brand'

const links = [
  { href: '#solutions', label: 'Решения' },
  { href: '#approach', label: 'Подход' },
  { href: '#contact', label: 'Контакты' },
]

const menuVariants: Variants = {
  hidden: { opacity: 0, y: -10, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.28,
      ease: EASE_OUT,
      staggerChildren: 0.055,
      delayChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.98,
    transition: { duration: 0.18, ease: 'easeIn' },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: -6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT } },
  exit: { opacity: 0, y: -4, transition: { duration: 0.12 } },
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLElement>(null)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node
      if (!headerRef.current?.contains(target) && !menuRef.current?.contains(target)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [menuOpen])

  return (
    <>
      <header className="site-header" ref={headerRef}>
        <a href="#top" aria-label="TechWave — на главную">
          <Brand />
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav className="nav" aria-label="Основная навигация">
          {links.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact">
            Обсудить задачу
            <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      {createPortal(
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-nav"
              ref={menuRef}
              className="mobile-nav"
              aria-label="Основная навигация"
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {links.map(({ href, label }) => (
                <motion.a key={href} href={href} variants={itemVariants} onClick={closeMenu}>
                  {label}
                </motion.a>
              ))}
              <motion.a className="nav-cta" href="#contact" variants={itemVariants} onClick={closeMenu}>
                Обсудить задачу
                <ArrowUpRight size={15} />
              </motion.a>
            </motion.nav>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
