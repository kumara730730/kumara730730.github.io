import { useEffect, useRef, useState } from 'react'
import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX, ChevronUp, X } from 'lucide-react'
import { audio, audioAction, bands, sample, soundLevel } from './audio'
import { tracks } from '../data/tracks'
import { set, useSite } from '../store'
import s from '../styles/site.module.css'

// @section MUSIC_PLAYER
function clock(t: number) {
  return Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0')
}
function Vinyl() {
  const song = tracks[useSite((x) => x.track)]
  return (
    <span className={s.record} aria-hidden="true">
      <span style={song.cover ? { backgroundImage: 'url(' + song.cover + ')' } : undefined} />
    </span>
  )
}
function Toggle() {
  const plays = useSite((x) => x.playing)
  const action = plays ? 'Pause' : 'Play'
  return (
    <button
      className={s.toggle}
      aria-label={action + ' music'}
      data-label={action}
      onClick={() => audioAction('toggle')}
    >
      {plays ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
    </button>
  )
}
export function Deck() {
  const { track, playing, muted } = useSite()
  const song = tracks[track]
  const [at, seek] = useState(audio.currentTime),
    [duration, length] = useState(audio.duration || 0)
  const [volume, volumeTo] = useState(soundLevel())
  const [failed, error] = useState(false)
  useEffect(() => {
    const update = () => {
      seek(audio.currentTime)
      length(audio.duration || 0)
      volumeTo(soundLevel())
    }
    const fail = () => error(true),
      clear = () => error(false)
    audio.addEventListener('timeupdate', update)
    audio.addEventListener('durationchange', update)
    audio.addEventListener('error', fail)
    audio.addEventListener('playing', clear)
    audio.addEventListener('unavailable', fail)
    return () => {
      audio.removeEventListener('timeupdate', update)
      audio.removeEventListener('durationchange', update)
      audio.removeEventListener('error', fail)
      audio.removeEventListener('playing', clear)
      audio.removeEventListener('unavailable', fail)
    }
  }, [])
  return (
    <div className={s.player} data-playing={playing}>
      <div className={s.turntable}>
        <Vinyl />
        <i />
      </div>
      <div className={s.deck}>
        <div className={s.song}>
          <div>
            <strong>{song.title}</strong>
            <span>{song.artist}</span>
          </div>
          {song.url ? (
            <a href={song.url} target="_blank" rel="noopener noreferrer">
              {song.credit} ↗
            </a>
          ) : (
            <small>{song.credit}</small>
          )}
        </div>
        {failed && <p role="alert">Track unavailable. Try Play or the next track.</p>}
        <div className={s.times}>
          {clock(at)}
          <input
            aria-label="Seek"
            type="range"
            min="0"
            max={Math.ceil(duration)}
            step="1"
            value={at}
            disabled={!duration}
            aria-valuetext={clock(at)}
            onChange={(e) => {
              audio.currentTime = Math.min(+e.target.value, duration)
              seek(audio.currentTime)
            }}
          />
          {duration ? clock(duration) : '–:––'}
        </div>
        <div className={s.between}>
          <div className={s.transport}>
            <button onClick={() => audioAction('prev')} aria-label="Previous track">
              <SkipBack size={16} />
            </button>
            <Toggle />
            <button onClick={() => audioAction('next')} aria-label="Next track">
              <SkipForward size={16} />
            </button>
          </div>
          <div className={s.volume}>
            <button onClick={() => audioAction('mute')} aria-label={muted ? 'Unmute' : 'Mute'}>
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <input
              type="range"
              aria-label="Volume"
              min="0"
              max="100"
              value={volume * 100}
              onChange={(e) => volumeTo(soundLevel(+e.target.value / 100))}
            />
          </div>
        </div>
      </div>
      <div className={s.cue}>
        <span>
          {String(track + 1).padStart(2, '0')} / {String(tracks.length).padStart(2, '0')}
        </span>
        <button onClick={() => audioAction('next')}>
          Next &nbsp; {tracks[(track + 1) % tracks.length].title} ↗
        </button>
      </div>
    </div>
  )
}
export function Music() {
  const { entered, track, playing, player, menu, picture } = useSite()
  const ref = useRef<HTMLDivElement>(null)
  const open = useRef<HTMLButtonElement>(null)
  const [dock, showDock] = useState(true)
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) set({ player: false })
    }
    const keyboard = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && useSite.getState().player) {
        e.stopPropagation()
        set({ player: false })
        open.current?.focus({ preventScroll: true })
        return
      }
      if (!ref.current?.contains(e.target as Node) || (e.target as HTMLElement).matches('button,input'))
        return
      if (e.code === 'Space') {
        e.preventDefault()
        audioAction('toggle')
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault()
        if (audio.duration)
          audio.currentTime = Math.min(
            audio.duration,
            Math.max(0, audio.currentTime + (e.key === 'ArrowLeft' ? -5 : 5)),
          )
      }
    }
    document.addEventListener('keydown', keyboard)
    document.addEventListener('pointerdown', outside)
    return () => {
      document.removeEventListener('keydown', keyboard)
      document.removeEventListener('pointerdown', outside)
    }
  }, [])
  const current = useSite((x) => x.current)
  useEffect(() => {
    const deck = document.getElementById('on-repeat')
    if (!deck) {
      showDock(true)
      return
    }
    const observer = new IntersectionObserver(([e]) => {
      showDock(!e.isIntersecting)
      if (e.isIntersecting) set({ player: false })
    })
    observer.observe(deck)
    const hero = document.getElementById('home')
    const corner = new IntersectionObserver(([e]) => {
      ref.current?.toggleAttribute('data-compact', !e.isIntersecting)
    })
    if (hero) corner.observe(hero)
    return () => {
      observer.disconnect()
      corner.disconnect()
    }
  }, [current, entered])
  useEffect(() => {
    if (!playing) return
    let frame = 0
    function render() {
      sample()
      ref.current
        ?.querySelectorAll<HTMLElement>('b')
        .forEach((el, i) => (el.style.transform = 'scaleY(' + (0.15 + bands[2 + i * 3] / 255) + ')'))
      frame = requestAnimationFrame(render)
    }
    render()
    return () => cancelAnimationFrame(frame)
  }, [playing])
  if (!entered || !tracks.length) return null
  return (
    <div
      className={s.fixedPlayer}
      data-compact={current ? '' : undefined}
      hidden={!dock || menu || !!picture}
      ref={ref}
      data-playing={playing}
      tabIndex={0}
      role="region"
      aria-label="Music. Space plays or pauses. Arrows seek."
    >
      <Toggle />
      <button
        ref={open}
        className={s.control}
        onClick={() => set({ player: !player })}
        aria-expanded={player}
        aria-label={tracks[track].title + ' · Music controls'}
      >
        <Vinyl />
        <span>{tracks[track].title}</span>
        <span className={s.eq}>
          {Array.from({ length: 5 }, (_, i) => (
            <b key={i} />
          ))}
        </span>
        <ChevronUp size={15} />
      </button>
      {player && (
        <div className={s.popPlayer}>
          <button
            className={s.close}
            aria-label="Collapse player"
            onClick={() => {
              set({ player: false })
              open.current?.focus()
            }}
          >
            <X size={16} />
          </button>
          <Deck />
        </div>
      )}
    </div>
  )
}
// @end MUSIC_PLAYER
