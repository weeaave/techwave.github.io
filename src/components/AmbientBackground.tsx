import { motion, useReducedMotion } from 'motion/react'

const orbs = [
  {
    className: 'ambient-orb ambient-orb--teal',
    duration: 18,
    drift: { x: [0, 32, 0], y: [0, -20, 0] },
  },
  {
    className: 'ambient-orb ambient-orb--blue',
    duration: 24,
    drift: { x: [0, -28, 0], y: [0, 18, 0] },
  },
]

export function AmbientBackground() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="ambient-background" aria-hidden="true">
      {orbs.map(({ className, duration, drift }) => (
        <motion.span
          key={className}
          className={className}
          animate={reduceMotion ? undefined : drift}
          transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}
