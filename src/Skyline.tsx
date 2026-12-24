import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Button } from './components/ui/button'
import { nextHint, revealTimes } from './discovery'
import { projects } from './projects'

// Pixel coordinates on the 800 × 480 illustration.
const clues = [
  [527, 387, '#57f9ff'], [470, 224, '#ffd45b'], [668, 151, '#ff679c'],
  [411, 145, '#7cffee'], [743, 295, '#8affab'], [605, 321, '#ff88d6'],
  [371, 308, '#f99afd'], [698, 400, '#ffcd70'], [547, 247, '#84ffff'],
  [601, 80, '#c598ff'], [436, 363, '#ff9386'], [717, 217, '#6cfaff'],
] as const

export function Egg({ color = '#ff77c4' }: { color?: string }) {
  return (
    <svg className="egg" width="28" height="32" viewBox="0 0 14 16" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#150e38" d="M5 0h4v1h2v2h1v2h1v3h1v5h-1v1h-1v1h-2v1H4v-1H2v-1H1v-1H0V8h1V5h1V3h1V1h2z"/>
      <path fill={color} d="M5 1h4v1h1v1h1v2h1v3h1v5h-2v1h-1v1H4v-1H3v-1H1V8h1V5h1V3h1V2h1z"/>
      <path fill="#fff7df" d="M5 1h4v1h1v1H6v1H5v2H3V3h1V2h1zM2 8h2v2H2zm2 2h2v2H4zm2-2h2v2H6zm2 2h2v2H8zm2-2h2v2h-2z"/>
      <path fill="#48147e" opacity=".48" d="M10 3h1v2h1v3h1v5h-2v1h-1v1H4v-1H3v-1h6v-1h2V6h-1z"/>
    </svg>
  )
}

export function ProjectEgg({ index }: { index: number }) {
  return <Egg color={clues[index][2]} />
}

type Props = {
  found: number[]
  onFind: (index: number) => void
  paused: boolean
  showAll: boolean
}

export function Skyline({ found, onFind, paused, showAll }: Props) {
  const [revealed, setRevealed] = useState<number[]>([])
  const [highlight, setHighlight] = useState(-1)
  const elapsed = useRef(0)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const update = () => setInView(!document.hidden && scrollY < innerHeight * 0.75)
    update()
    window.addEventListener('scroll', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      window.removeEventListener('scroll', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  const next = nextHint(found, revealed, projects.length)
  useEffect(() => {
    if (paused || !inView || showAll || next === -1) return
    const timer = window.setInterval(() => {
      elapsed.current += .5
      if (elapsed.current >= revealTimes[revealed.length]) {
        setRevealed(prev => [...prev, next])
        setHighlight(next)
      }
    }, 500)
    return () => clearInterval(timer)
  }, [paused, inView, showAll, next, revealed.length])

  useEffect(() => {
    const timer = window.setTimeout(() => setHighlight(-1), 2800)
    return () => clearTimeout(timer)
  }, [highlight])

  return (
    <div className="scene">
      <div className="city">
        <svg aria-hidden="true" className="circuit" viewBox="0 0 800 480" preserveAspectRatio="none">
          {found.slice(1).map((index, order) => {
            const [x, y] = clues[index]
            const [fromX, fromY] = clues[found[order]]
            const mid = (fromX + x) / 2
            return <path key={index} d={`M${fromX} ${fromY} H${mid} L${x} ${y}`} />
          })}
        </svg>
        {clues.map(([x, y, color], i) => {
          const seen = found.includes(i)
          const lit = showAll || revealed.includes(i)
          const style = {
            left: `${x / 8}%`, top: `${y / 4.8}%`, '--glow': color, '--delay': `${-i * .39}s`,
          } as CSSProperties
          return (
            <Button key={i} variant="ghost" style={style}
              className={`clue ${seen ? 'collected' : lit ? 'lit' : 'hidden-egg'} ${highlight === i && !seen ? 'pulse' : ''} ${x > 670 ? 'east' : ''}`}
              onClick={() => onFind(i)} aria-label={`${seen ? 'Revisit' : 'Discover'} ${projects[i].title}`}>
              <ProjectEgg index={i} />
              <span className="clue-label">{projects[i].title}</span>
            </Button>
          )
        })}
      </div>
    </div>
  )
}
