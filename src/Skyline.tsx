import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Button } from './components/ui/button'
import { nextHint, revealTimes } from './discovery'
import { projects } from './projects'

// Positions on the rooftop illustration, in the circuit's 800 × 480 viewBox.
const clues = [
  [499, 375, '#45faff'], [470, 222, '#ff367c'], [674, 115, '#ff4278'],
  [419, 144, '#4cfcff'], [736, 298, '#70faff'], [638, 325, '#ff5ab4'],
  [399, 287, '#ff3c96'], [684, 387, '#ff4078'], [534, 266, '#54efff'],
  [542, 79, '#ae87ff'], [432, 351, '#bd8aff'], [709, 214, '#6cfaff'],
] as const

export function Egg({ color = '#ff3066' }: { color?: string }) {
  return (
    <svg className="egg" width="28" height="32" viewBox="0 0 24 28" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
      <path fill="#080917" d="M9 2h6l4 5 3 8v5l-5 6H7l-5-6v-5l3-8z"/>
      <path d="m3 13 5 4 4-4 4 4 5-4M8 10l3-5m-2 17h6"/>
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
