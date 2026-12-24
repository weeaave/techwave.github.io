type SectionLabelProps = {
  children: string
}

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-line" aria-hidden="true" />
      {children}
    </div>
  )
}
