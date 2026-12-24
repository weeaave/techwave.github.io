import { motion, useReducedMotion } from 'motion/react'

const orbs = [
  {
    className: 'ambient-orb ambient-orb--one',
    animate: { x: [0, 46, -22, 0], y: [0, -30, 22, 0], scale: [1, 1.08, 0.96, 1] },
    duration: 19,
  },
  {
    className: 'ambient-orb ambient-orb--two',
    animate: { x: [0, -38, 26, 0], y: [0, 26, -22, 0], scale: [1, 0.94, 1.06, 1] },
    duration: 23,
  },
  {
    className: 'ambient-orb ambient-orb--three',
    animate: { x: [0, 24, -28, 0], y: [0, -20, 14, 0], scale: [1, 1.05, 0.95, 1] },
    duration: 27,
  },
]

export function AmbientBackground() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="ambient-background" aria-hidden="true">
      {orbs.map((orb) => (
        <motion.span
          key={orb.className}
          className={orb.className}
          animate={reduceMotion ? undefined : orb.animate}
          transition={{ duration: orb.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}
