import { useEffect, useState } from 'react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import { ArrowUp, ArrowUpRight, ChevronsDown, FolderOpen, Gamepad2, MapPin } from 'lucide-react'
import { Button } from './components/ui/button'
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './components/ui/dialog'
import { Egg, ProjectEgg, Skyline } from './Skyline'
import { Skills } from './Skills'
import { Sound } from './Sound'
import { projects } from './projects'
import { readProgress } from './discovery'
import './styles.css'

const github = 'https://github.com/fruityvegetables'
const saveKey = 'afterglow.eggs'
const year = new Date().getFullYear()

function loadProgress() {
  try {
    return readProgress(projects.map(project => project.repo), localStorage.getItem(saveKey))
  } catch {
    return []
  }
}

function App() {
  const [found, setFound] = useState(loadProgress)
  const [panel, setPanel] = useState<number | 'help'>('help')
  const [open, setOpen] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const project = typeof panel === 'number' ? projects[panel] : null
  const complete = found.length === projects.length

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  function save(next: number[]) {
    setFound(next)
    try {
      localStorage.setItem(saveKey, JSON.stringify(next.map(i => projects[i].repo)))
    } catch {
      // Progress still works for this visit when storage is blocked.
    }
  }

  // Keep the last panel mounted throughout the dialog's exit animation.
  function openPanel(content: number | 'help') {
    setPanel(content)
    setOpen(true)
  }

  function discover(i: number) {
    if (!found.includes(i)) save([...found, i])
    openPanel(i)
  }

  const [round, setRound] = useState(0)
  function reset() {
    save([])
    setRound(round + 1)
    setShowAll(false)
    setOpen(false)
  }

  return (
    <main>
      <section id="home" className="hero" aria-label="Garrett Troyer’s Austin skyline">
        <header>
          <a href="#home" className="logo" aria-label="Garrett Troyer home">
            <img width="63" height="31" src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" />
          </a>
          <nav aria-label="Main">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#about">About</a>
            <a className="github" href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
              <SiGithub size={18} /><span>GitHub</span><ArrowUpRight size={16} />
            </a>
          </nav>
        </header>
        <div className="intro">
          <div className="location"><MapPin size={17} strokeWidth={2.5} />Austin, TX</div>
          <h1><img src={`${import.meta.env.BASE_URL}garrett.svg`} alt="Garrett Troyer" width="605" height="209" /></h1>
          <p>DevOps engineer &amp; electrical engineering student.<br />Aspiring <strong>neural interface engineer.</strong></p>
          <div className="actions">
            <a className="action primary" href="#projects"><FolderOpen />View projects</a>
            <Button className="action secondary" onClick={() => openPanel('help')}><Gamepad2 />How to play</Button>
          </div>
        </div>
        <Skyline key={round} paused={open} showAll={showAll || reduced} found={found} onFind={discover} />
        <div className="hud">
          <Button variant="ghost" className="progress" onClick={() => openPanel('help')}>
            <Egg />
            <span aria-live="polite">
              {complete ? 'All eggs found!' : <><b>{found.length}</b> / {projects.length} eggs found</>}
              <span className="meter" aria-hidden="true">
                {projects.map(({repo}, i) => <i key={repo} className={i < found.length ? 'filled' : ''} />)}
              </span>
            </span>
          </Button>
          <a className="scroll" href="#projects" aria-label="Scroll to projects"><ChevronsDown /></a>
          <Sound />
        </div>
      </section>

      <section id="projects" className="section">
        <div className="eyebrow">01 / Project archive</div>
        <h2>Projects</h2>
        <div className="project-list">
          {projects.map(({ title, repo, stack }, i) => (
            <Button key={repo} className="project" variant="ghost" onClick={() => openPanel(i)}>
              <ProjectEgg index={i} />
              <span><b>{title}</b><small>{stack.slice(0, 3).join(' · ')}</small></span>
              <ArrowUpRight />
            </Button>
          ))}
        </div>
        <a className="text-link" href={`${github}?tab=repositories`} target="_blank" rel="noopener noreferrer">All repositories on GitHub <ArrowUpRight /></a>
      </section>
      <Skills />
      <section id="about" className="section">
        <div className="eyebrow">03 / About me</div>
        <h2>From software to signals</h2>
        <div className="bio">
          <div>
            <p>I’m Garrett, a DevOps engineer in Austin, Texas. I’m studying electrical engineering, and my dream is to become a neural interface engineer.</p>
            <p>At Pushnami, I used traffic patterns to identify bots, built reports across databases, and led a project to improve push notifications. Teaching has been a thread through my work, from writing coding lessons to helping new teammates get up to speed.</p>
            <a className="text-link" href={github} target="_blank" rel="noopener noreferrer"><SiGithub /> fruityvegetables <ArrowUpRight /></a>
          </div>
          <dl>
            <dt>Support Software Developer</dt><dd>Pushnami · 2022–2025</dd>
            <dt>Teaching Assistant</dt><dd>Trilogy Education · 2021–2022</dd>
            <dt>Instructor</dt><dd>My Coding Place · 2021</dd>
            <dt>A.A.S. in Computer Programming</dt><dd>San Antonio College</dd>
            <dt>Full Stack Development Boot Camp</dt><dd>University of Texas at Austin</dd>
          </dl>
        </div>
      </section>
      <footer className="section"><span>© {year} Garrett Troyer</span><a href="#home">Back to the skyline <ArrowUp /></a></footer>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="panel">
          {project && typeof panel === 'number' ? (
            <>
              <div className="eyebrow"><ProjectEgg index={panel} /> {found.includes(panel) ? 'Egg found' : 'Project'} / {String(panel + 1).padStart(2, '0')}</div>
              <DialogTitle>{project.title}</DialogTitle>
              <DialogDescription>{project.description}</DialogDescription>
              <p>{project.detail}</p>
              <ul>{project.stack.map(s => <li key={s}>{s}</li>)}</ul>
              <a className="action primary" href={`${github}/${project.repo}`} target="_blank" rel="noopener noreferrer"><SiGithub />View on GitHub <ArrowUpRight /></a>
            </>
          ) : (
            <>
              <div className="eyebrow"><Egg /> {found.length} / {projects.length} eggs found</div>
              <DialogTitle>{complete ? 'Skyline complete!' : 'How to play'}</DialogTitle>
              <DialogDescription>{complete ? 'You connected every project in the skyline. Start a new hunt whenever you like.' : 'Twelve eggs are hidden across Austin. Click, tap, or tab to an egg to open a project and add it to your collection.'}</DialogDescription>
              {!complete && <p>{showAll || reduced ? 'Every egg is lit up.' : 'Watch for glints. The eggs light up one by one, faster as you explore.'} You can also browse the project archive without collecting eggs.</p>}
              {!complete && !showAll && !reduced && <Button className="action primary" onClick={() => { setShowAll(true); setOpen(false) }}>Light up all eggs</Button>}
              {(found.length > 0 || showAll) && <Button className="action secondary" onClick={reset}>Restart hunt</Button>}
              <Button variant="ghost" className="return" onClick={() => setOpen(false)}>Back to the skyline</Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  )
}

export default App
