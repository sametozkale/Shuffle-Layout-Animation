import { MeshGradient } from '@paper-design/shaders-react'

type MeshGradientBackgroundProps = {
  className?: string
  style?: React.CSSProperties
  reducedMotion?: boolean
}

export function MeshGradientBackground({ className, style, reducedMotion }: MeshGradientBackgroundProps) {
  return (
    <div
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        ...style,
      }}
      aria-hidden="true"
    >
      <MeshGradient
        width="100%"
        height="100%"
        colors={[
          '#fdeff4', // ultra soft pink
          '#fbe9f3', // blush
          '#f3eefc', // pale lavender
          '#eeecff', // misty violet
          '#e9f7fd', // airy blue
          '#eafbf5', // soft mint
          '#fdf7ee', // warm cream
        ]}
        speed={reducedMotion ? 0 : 0.38}
        distortion={0.3}
        swirl={0.1}
        scale={1.2}
        grainMixer={0}
        grainOverlay={0}
        fit="cover"
        minPixelRatio={1.5}
      />
    </div>
  )
}

