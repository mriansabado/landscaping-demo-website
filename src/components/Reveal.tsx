import { useEffect, useRef, type ElementType, type ReactNode } from 'react'
import { animate, stagger as staggerHelper } from 'animejs'

interface RevealProps {
  children: ReactNode
  className?: string
  as?: ElementType
  id?: string
  y?: number
  staggerChildren?: boolean
  staggerDelay?: number
}

export default function Reveal({
  children,
  className = '',
  as: Tag = 'div',
  id,
  y = 22,
  staggerChildren = false,
  staggerDelay = 80,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const targets: Element[] = staggerChildren ? Array.from(el.children) : [el]
    targets.forEach((t) => {
      const node = t as HTMLElement
      node.style.opacity = '0'
      node.style.transform = `translateY(${y}px)`
    })

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          animate(targets, {
            opacity: [0, 1],
            translateY: [y, 0],
            duration: 650,
            delay: staggerChildren ? staggerHelper(staggerDelay) : 0,
            ease: 'outQuad',
          })
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [y, staggerChildren, staggerDelay])

  const Component = Tag as ElementType
  return (
    <Component ref={ref} id={id} className={className}>
      {children}
    </Component>
  )
}
