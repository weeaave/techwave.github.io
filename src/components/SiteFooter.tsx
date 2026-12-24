import { ArrowUpRight, LockKeyhole } from 'lucide-react'
import { Brand } from './Brand'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-inner">
        <a className="footer-brand" href="#top">
          <Brand />
        </a>

        <span className="footer-demo">
          <LockKeyhole size={14} aria-hidden="true" />
          ДЕМО-ПРОЕКТ · НЕ КОММЕРЧЕСКИЙ ПРОДУКТ
        </span>

        <a className="footer-top" href="#top">
          Наверх
          <ArrowUpRight size={15} />
        </a>
      </div>

      <div className="section-wrap footer-bottom">
        <span>© 2026 TechWave Demo</span>
        <span>Концепт цифровой платформы</span>
      </div>
    </footer>
  )
}
