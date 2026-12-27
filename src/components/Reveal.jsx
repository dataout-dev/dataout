import { useLayoutEffect, useRef } from 'react'
import { animate } from 'animejs'
import { useRevealOnScroll } from '../lib/useRevealOnScroll'

const HIDDEN_STYLE = { opacity: 0, transform: 'translateY(16px)' }

function Reveal({ as: Tag = 'div', className = '', style, index = 0, children, ...rest }) {
  const [ref, visible] = useRevealOnScroll()
  const animated = useRef(false)

  useLayoutEffect(() => {
    if (!visible || animated.current || !ref.current) return
    animated.current = true

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      ref.current.style.opacity = ''
      ref.current.style.transform = ''
      return
    }

    // Each Reveal watches its own IntersectionObserver, so siblings don't share one
    // animejs call to stagger() — this index-based delay fakes the same cascade.
    animate(ref.current, {
      opacity: { from: 0, to: 1, ease: 'outQuad' },
      translateY: { from: 16, to: 0, ease: 'outBack(1.4)' },
      duration: 650,
      delay: Math.min(index, 8) * 70,
    })
  }, [visible, index])

  return (
    <Tag ref={ref} className={className} style={visible ? style : { ...style, ...HIDDEN_STYLE }} {...rest}>
      {children}
    </Tag>
  )
}

export default Reveal
