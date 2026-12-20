import { ArrowUpRight, LockKeyhole, Radio } from 'lucide-react'

function Brand() {
  return <span className="brand"><span className="brand-mark"><Radio size={18} /></span><span>techwave<span className="brand-period">.</span></span></span>
}

export function SiteFooter() {
  return (
    <footer className="site-footer"><div className="section-wrap footer-inner"><a className="footer-brand" href="#top"><Brand /></a><span className="footer-demo"><LockKeyhole size={14} /> ДЕМО-ПРОЕКТ · НЕ КОММЕРЧЕСКИЙ ПРОДУКТ</span><a className="footer-top" href="#top">Наверх <ArrowUpRight size={15} /></a></div><div className="section-wrap footer-bottom"><span>© 2026 TechWave Demo</span><span>Концепт цифровой платформы</span></div></footer>
  )
}
