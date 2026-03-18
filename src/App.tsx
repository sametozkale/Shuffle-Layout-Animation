import { useEffect, useRef, useState } from 'react'
import { LayoutGroup, motion, useReducedMotion, type Transition } from 'framer-motion'
import './App.css'
import { CARD_IDS, LAYOUT_VARIANTS, pickNextIndex, shuffleCardPlacements } from './shuffleLayouts'
import { MeshGradientBackground } from './components/MeshGradientBackground'

function App() {
  const reduceMotion = useReducedMotion()
  const [isShuffling, setIsShuffling] = useState(false)
  const [layoutIndex, setLayoutIndex] = useState(0)
  const [layout, setLayout] = useState(() => shuffleCardPlacements(LAYOUT_VARIANTS[0]!))
  const intervalRef = useRef<number | null>(null)
  const recentRef = useRef<number[]>([0])

  const layoutTransition: Transition = reduceMotion
    ? { duration: 0 }
    : { type: 'spring', stiffness: 320, damping: 34, mass: 0.9 }

  useEffect(() => {
    // Ensure we never start from an invalid variant (overlaps/duplicates are rejected in shuffler).
    setLayout((prev) => shuffleCardPlacements(LAYOUT_VARIANTS[layoutIndex]!, prev, 7))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const step = () => {
    setLayoutIndex((current) => {
      const max = LAYOUT_VARIANTS.length
      if (max <= 1) return 0

      const avoid = new Set<number>(recentRef.current)
      avoid.add(current)

      let next = current
      for (let i = 0; i < 12; i += 1) {
        const candidate = pickNextIndex(current, max)
        if (!avoid.has(candidate)) {
          next = candidate
          break
        }
        next = candidate
      }

      recentRef.current = [next, current, ...recentRef.current].slice(0, 3)
      setLayout((prev) => shuffleCardPlacements(LAYOUT_VARIANTS[next]!, prev, 7))
      return next
    })
  }

  const start = () => {
    if (isShuffling) return
    setIsShuffling(true)
    step()
  }

  const stop = () => {
    setIsShuffling(false)
  }

  useEffect(() => {
    if (!isShuffling) return
    if (intervalRef.current != null) window.clearInterval(intervalRef.current)
    intervalRef.current = window.setInterval(step, 2000)
    return () => {
      if (intervalRef.current != null) window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isShuffling])

  useEffect(() => {
    return () => {
      if (intervalRef.current != null) window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  return (
    <main className="app" aria-label="Shuffle layout preview">
      <div className="stack">
        <div className="frameOuter" data-shuffling={isShuffling ? 'true' : 'false'}>
          {isShuffling ? (
            <span className="shuffleBadge" aria-hidden="true">
              <img className="shuffleBadgeImg" src="/shufflling.svg" alt="" />
            </span>
          ) : null}
          <span className="cornerHandle tl" aria-hidden="true" />
          <span className="cornerHandle tr" aria-hidden="true" />
          <span className="cornerHandle bl" aria-hidden="true" />
          <span className="cornerHandle br" aria-hidden="true" />

          <div className="frameInner">
            <MeshGradientBackground className="frameShader" reducedMotion={Boolean(reduceMotion)} />
            <LayoutGroup id="shuffle-layout">
              <motion.div
                className="grid"
                layout
                transition={layoutTransition}
              >
                {CARD_IDS.map((id) => (
                  <Card
                    key={id}
                    placement={layout[id]}
                    transition={layoutTransition}
                  />
                ))}
              </motion.div>
            </LayoutGroup>
          </div>
        </div>

        <button
          className="toggleBtn"
          type="button"
          onClick={isShuffling ? stop : start}
          aria-label={isShuffling ? 'Stop shuffling' : 'Start shuffling'}
        >
          {isShuffling ? 'Stop' : 'Start'}
        </button>
      </div>
    </main>
  )
}

export default App

function Card({
  placement,
  transition,
}: {
  placement: { col: number; colSpan: number; row: number; rowSpan: number }
  transition: Transition
}) {
  return (
    <motion.div
      className="shapeWrap"
      layout
      transition={transition}
      style={{
        gridColumn: `${placement.col} / span ${placement.colSpan}`,
        gridRow: `${placement.row} / span ${placement.rowSpan}`,
      }}
      aria-hidden="true"
    >
      <div className="shape">
        <span className="shapeInner" />
      </div>
    </motion.div>
  )
}

