import { useReveal } from '../hooks/useReveal.js'

// A card in a grid that fades in the first time it scrolls into view. Unlike Reveal it plays an animation rather than
// a transition, so the card keeps its own hover and tilt transitions. `index` staggers cards that arrive together.
export default function FadeCard({ as = 'div', className = '', index = 0, children, ...rest }) {
  const Tag = as
  const [ref, visible] = useReveal()
  return (
    <Tag
      ref={ref}
      className={`fade-card ${visible ? 'is-visible' : ''} ${className}`}
      style={{ animationDelay: `${(index % 3) * 90}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
