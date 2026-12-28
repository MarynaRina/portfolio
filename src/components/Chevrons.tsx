import { useId } from 'react'

const layers = [
  { offset: 0, from: '#4a3459', to: '#2b1d37' },
  { offset: 110, from: '#8a5c9e', to: '#3f2a52' },
  { offset: 220, from: '#f1fab4', to: '#7f9b30' },
]

export function Chevrons({ className, stretch = false }: { className: string; stretch?: boolean }) {
  const id = useId()
  return (
    <svg
      className={className}
      viewBox="-70 0 570 620"
      preserveAspectRatio={stretch ? 'none' : 'xMaxYMin meet'}
      aria-hidden="true"
    >
      <defs>
        {layers.map((layer) => (
          <linearGradient key={layer.offset} id={`${id}${layer.offset}`} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" stopColor={layer.from} />
            <stop offset="1" stopColor={layer.to} />
          </linearGradient>
        ))}
      </defs>
      {layers.map((layer) => (
        <path
          key={layer.offset}
          transform={`translate(${layer.offset} 0)`}
          d="M20,0 L280,310 L20,620 L-70,620 L190,310 L-70,0 Z"
          fill={`url(#${id}${layer.offset})`}
        />
      ))}
    </svg>
  )
}
