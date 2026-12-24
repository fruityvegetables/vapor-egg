import { useEffect, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { Button } from './components/ui/button'

// A quiet, repeating electric-piano progression, generated locally after a click.
function playChord(audio: AudioContext, step: number) {
  const chords = [[45, 52, 60, 64, 71], [41, 48, 57, 64, 67], [48, 55, 59, 62, 67], [43, 50, 57, 62, 65]]
  chords[step % chords.length].forEach((note, i) => {
    const start = audio.currentTime + i * .19
    const gain = audio.createGain()
    const tone = audio.createOscillator()
    tone.frequency.value = 440 * 2 ** ((note - 69) / 12)
    tone.connect(gain).connect(audio.destination)
    gain.gain.setValueAtTime(0, start)
    gain.gain.linearRampToValueAtTime(i ? .033 : .06, start + .13)
    gain.gain.exponentialRampToValueAtTime(.0001, start + 5)
    tone.start(start)
    tone.stop(start + 5)
  })
}

export function Sound() {
  const [audio, setAudio] = useState<AudioContext | null>(null)
  useEffect(() => {
    if (!audio) return
    let chord = 0
    playChord(audio, chord)
    const timer = window.setInterval(() => playChord(audio, ++chord), 3200)
    const update = () => document.hidden ? audio.suspend() : audio.resume()
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
      void audio.close()
    }
  }, [audio])

  if (!window.AudioContext) return null
  return (
    <Button variant="ghost" className="sound" aria-pressed={!!audio}
      onClick={() => setAudio(audio ? null : new AudioContext())}>
      {audio ? <Volume2 /> : <VolumeX />} Sound {audio ? 'on' : 'off'}
    </Button>
  )
}
