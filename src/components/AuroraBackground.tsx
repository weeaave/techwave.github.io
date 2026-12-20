import Aurora from './reactbits/Aurora'

export function AuroraBackground() {
  return (
    <div className="hero-atmosphere" aria-hidden="true">
      <Aurora
        className="aurora-canvas-wrap"
        colorStops={['#37D7C3', '#3167E8', '#88E8DF']}
        amplitude={0.7}
        blend={0.72}
        speed={0.16}
        height={0.32}
        scale={1.05}
        glow={0.28}
        brightness={0.58}
        layers={2}
        direction="top"
        mouseInteraction
        intro
        opacity={0.78}
        dpr={1.25}
      />
    </div>
  )
}
