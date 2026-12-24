import { useEffect } from 'react'
import Lenis from 'lenis'

// Inertial wheel scrolling; touch devices keep native scrolling and
// prefers-reduced-motion is respected by Lenis itself.
export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.09,
    })

    return () => lenis.destroy()
  }, [])
}
