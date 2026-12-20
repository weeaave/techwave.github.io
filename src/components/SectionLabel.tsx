type SectionLabelProps = {
  children: string
  light?: boolean
}

export function SectionLabel({ children, light = false }: SectionLabelProps) {
  return <div className={`eyebrow${light ? ' eyebrow-light' : ''}`}><span className="eyebrow-line" />{children}</div>
}
