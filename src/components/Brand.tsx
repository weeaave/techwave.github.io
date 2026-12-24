import { Radio } from 'lucide-react'

export function Brand() {
  return (
    <span className="brand">
      <span className="brand-mark" aria-hidden="true">
        <Radio size={18} strokeWidth={2.2} />
      </span>
      <span>
        techwave<span className="brand-period">.</span>
      </span>
    </span>
  )
}
