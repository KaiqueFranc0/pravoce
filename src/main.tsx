import { giftDuration } from './gift-duration'
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import { Present } from './Present'
import { Closet, closetImage } from './scenes/Dollhouse/Closet'
import { Tarot, landscapeTarot } from './scenes/Tarot/Tarot'
import { playlists, musicHintKey } from './config/playlists'
import { MusicRoom } from './scenes/MusicRoom/MusicRoom'
import { Apartment, roomUrl } from './scenes/NerdApartment/Apartment'
import { initial as initialSeries, loadSeries, storeSeries } from './scenes/NerdApartment/series'
import { scoreKey } from './scenes/NerdApartment/game'
import { GroundFloor, Places } from './scenes/GroundFloor/GroundFloor'
import { tarotKey } from './scenes/Tarot/draw'
import { advance, restore, routes, save, initial, storageKey, type Journey, type Phase } from './progress'
import { intro } from './config/messages'
import './scene.css'

function media(query: string) {
  const media = matchMedia(query)
  return (change: () => void) => {
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }
}
const descentMs = 5000
const orientation = '(orientation: portrait)'
const subscribeLayout = media(orientation)

function App() {
  const portrait = useSyncExternalStore(subscribeLayout, () => matchMedia(orientation).matches)
  const layout = portrait ? 'portrait' : 'wide'
  const [journey, setJourney] = useState(restore)
  const [series,setSeries] = useState(loadSeries)
  const [visit,setVisit] = useState(0)
  const [leavingIntro, setLeavingIntro] = useState(false)
  const {phase,level} = journey
  const next = routes[level]
  const current = routes[level-1]
  const ground = level === routes.length
  const closet = current?.to === 'floor4' && (phase === 'landing' || phase === 'waiting')
  const apartment = current?.to === 'floor3' && (phase === 'landing' || phase === 'waiting')
  const video = useRef<HTMLVideoElement>(null)
  const tarot = current?.to === 'floor2' && (phase === 'landing' || phase === 'waiting')
  const music = current?.to === 'floor1' && (phase === 'landing' || phase === 'waiting')
  const phaseRef = useRef(phase)
  const target = useRef<HTMLButtonElement>(null)
  const [lockedLayout, setLockedLayout] = useState(layout)
  const moving = phase === 'descending' || phase === 'animated'
  const rooftop = level === 0 && (phase === 'opening' || phase === 'open' || phase === 'closed' || phase === 'waiting')
  const path = '/transitions/' + (next?.folder ?? '') + (moving ? lockedLayout : layout)
  const hasVideo = !!next && ['opening','open','waiting','descending','landing'].includes(phase)
  const [arriving, setArriving] = useState(false)
  const [backup, setBackup] = useState('')
  useEffect(() => () => { if (backup) URL.revokeObjectURL(backup) }, [backup])

  const navigate = useCallback((updated:Journey)=>{
    phaseRef.current=updated.phase
    save(updated)
    setJourney(updated)
  },[])
  const onLetter = useCallback((letter:Journey['letter'])=>{
    navigate({...journey,letter,completed:journey.completed||letter==='read'})
  },[journey,navigate])
  function reset(){
    for(const key of [storageKey,scoreKey,tarotKey,musicHintKey]){
      try { localStorage.removeItem(key) } catch { /* Private browsing */ }
    }
    setSeries(initialSeries)
    navigate(initial)
  }
  const go = useCallback((next: Phase) => {
    if (next === 'landing') {
      setArriving(true)
      setBackup('')
    }
    navigate(advance(journey,next))
  }, [journey,navigate])
  useEffect(() => {
    if (!leavingIntro) return
    const timer = setTimeout(() => {
      setLeavingIntro(false)
      go('closed')
    }, 1250)
    return () => clearTimeout(timer)
  }, [leavingIntro, go])
  useEffect(() => {
    if (phase === 'open' || phase === 'landing' || phase === 'closed') target.current?.focus({ preventScroll:true })
    if (phase === 'opening' || phase === 'still' || moving) {
      const timeout = phase === 'opening' ? giftDuration + 50 : phase === 'animated' ? descentMs : moving ? descentMs + 2000 : 850
      const id = setTimeout(() => {
        if (phaseRef.current === phase) go(phase === 'opening' ? 'open' : phase === 'descending' ? 'still' : 'landing')
      }, timeout)
      return () => clearTimeout(id)
    }
  }, [phase, moving, go])

  useEffect(() => {
    if (phase !== 'waiting') return
    let active = true
    const player = video.current
    const arrival = new Image()
    arrival.src = path + '-end.webp'
    const poster = new Image()
    poster.src = path + '-steps.webp'
    const controller = new AbortController()
    let loadingBackup = false
    async function fallback() {
      if (!active || phaseRef.current !== 'waiting' || loadingBackup) return
      loadingBackup = true
      try {
        const response = await fetch(path + '-motion.webp', {signal:controller.signal})
        if (!response.ok) throw new Error('WebP')
        const blob = await response.blob()
        if (!active || phaseRef.current !== 'waiting') return
        setBackup(URL.createObjectURL(blob))
        setLockedLayout(layout)
        go('animated')
      } catch {
        if (active && phaseRef.current === 'waiting') go('still')
      }
    }
    const limit = setTimeout(() => {
      if (phaseRef.current === 'waiting') go('still')
    }, 6500)
    const retry = setTimeout(() => void fallback(), 3500)
    async function start() {
      await Promise.allSettled([arrival.decode(), poster.decode()])
      if (!active || loadingBackup) return
      if (!player || player.error) return fallback()
      if (player.readyState < 3) {
        player.addEventListener('canplay', start, { once:true })
        player.addEventListener('error', fallback, { once:true })
        return
      }
      try {
        await player.play()
        if (active && phaseRef.current === 'waiting') {
          setLockedLayout(layout)
          go('descending')
        }
      } catch { fallback() }
    }
    void start()
    return () => {
      active = false
      controller.abort()
      clearTimeout(retry)
      clearTimeout(limit)
      player?.removeEventListener('canplay', start)
      player?.removeEventListener('error', fallback)
    }
  }, [layout, path, phase, go])

  function action() {
    switch (phaseRef.current) {
      case 'intro': setLeavingIntro(true); break
      case 'closed': go('opening'); break
      case 'open': go('waiting'); break
      case 'landing': if(!ground) go('waiting'); break
    }
  }
  const descending = 'Descendo para o ' + next?.name
  const text = {
    intro: 'Abrir presente',
    closed: 'Abrir presente', opening: 'Abrindo…', open: 'Descer a escada',
    waiting: 'Preparando a descida…', descending,
    animated: descending, still: descending, landing:'Descer a escada',
  }[phase]
  const floorMenu = journey.completed && !journey.letter && (phase==='landing'||phase==='open') && <button className="floor-menu" aria-label="Rever os andares" onClick={()=>navigate({...journey,panel:true})}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/></svg>
      </button>
  return <main data-phase={phase} data-scene={phase === 'intro' ? 'intro' : current?.to ?? 'rooftop'}>
    {arriving && phase === 'landing' && <div className="door-reveal" aria-hidden="true"
      onAnimationEnd={() => setArriving(false)} />}
    {phase === 'intro' && <section className={leavingIntro ? 'intro leaving' : 'intro'}>
      <link rel="preload" as="image" href={`/assets/rooftop/${layout}.webp`} />
      <link rel="preload" as="image" href="/assets/rooftop/closed.webp" />
      <div className="message">
        {intro.map((line, i) => <p key={line}>
          {line.split(' ').map((word, j) => <span key={j}
            style={{animationDelay:`${(i ? 1690 : 120) + j * 100}ms`}}>
            {j ? ' ' : ''}{word}
          </span>)}
        </p>)}
        <button className="action" disabled={leavingIntro} onClick={action}>Continuar
          <svg width="21" height="18" viewBox="0 0 21 18" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M1 9h18m-7-7 7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>}
    {(rooftop || leavingIntro) && <>
      <div className="roof" style={{ backgroundImage:`url(/assets/rooftop/${layout}.webp)` }} />
      <Present pose={phase === 'open' || phase === 'waiting' ? 'open' : phase === 'opening' ? 'opening' : 'closed'} />
      {phase === 'closed' && <button aria-hidden="true" tabIndex={-1}
        className="hit" onClick={action} />}
    </>}
    {hasVideo && <video key={path} ref={video} className={moving ? 'visible' : ''}
      muted playsInline preload="auto" disablePictureInPicture aria-hidden="true"
      src={path+'.mp4'} poster={path+'-start.webp'}
      onEnded={() => { if (phaseRef.current === 'descending') go('landing') }}
      onError={() => { if (phaseRef.current === 'descending') go('still') }} />}
    {phase === 'animated' && <img className="arrival" alt="" src={backup} onError={() => go('still')} />}
    {!rooftop && !moving && phase !== 'intro' && <div className="arrival" style={{
      backgroundImage:phase === 'still' ? `url(${path}-steps.webp)` : `url(/transitions/${current.folder}${layout}-end.webp)`,
    }} />}
    {level === 0 && (phase === 'waiting' || moving || phase === 'still') && <>
      <link rel="preload" as="image" href={closetImage(portrait)} />
    </>}
    {closet && <Closet key={visit} waiting={phase === 'waiting'} onDescend={action} />}
    {next?.to === 'floor3' && (phase === 'waiting' || moving || phase === 'still') &&
      <link rel="preload" as="image" href={roomUrl} />}
    {apartment && <Apartment floorMenu={floorMenu} key={visit} waiting={phase==='waiting'} onDescend={action}
      game={series} onChange={game=>{setSeries(game);storeSeries(game)}} />}
    {next?.to === 'floor2' && (phase === 'waiting' || moving || phase === 'still') &&
      <link rel="preload" as="image" href={matchMedia(landscapeTarot).matches ? '/assets/tarot/sol-desktop.webp' : '/assets/tarot/sol-mobile.webp'} />}
    {tarot && <Tarot waiting={phase==='waiting'} onDescend={action} />}
    {next?.to === 'floor1' && (phase === 'waiting' || moving || phase === 'still') &&
      Object.values(playlists).map(({capa})=><link key={capa} rel="preload" as="image" href={'/assets/music-room/'+capa} />)}
    {music && <MusicRoom key={visit} completed={journey.completed} waiting={phase==='waiting'} onDescend={action}
      selected={journey.playlist} onSelect={playlist=>{
        const updated = {...journey,playlist}
        save(updated)
        setJourney(updated)
      }} onLeave={()=>save(journey)} />}
    {next?.to==='ground' && (phase==='waiting'||moving||phase==='still') &&
      <link rel="preload" as="image" href={portrait?'/assets/ground-floor/celular.jpg':'/assets/ground-floor/desktop.jpg'}/>}
    {ground && <GroundFloor journey={journey} onLetter={onLetter} onMenu={()=>navigate({...journey,panel:true})}/>}
    {journey.completed && (phase==='landing'||phase==='open') && <>
      {!apartment && floorMenu}
      {journey.panel && <Places onClose={()=>navigate({...journey,panel:false})} onReset={reset}
        onVisit={level=>{
          setVisit(v=>v+1)
          navigate({phase:level?'landing':'open',level,completed:true,letter:level===routes.length?'read':undefined})
        }}/>}
    </>}
    {!ground && !closet && !apartment && !tarot && !music && phase !== 'intro' && <div className="controls" aria-live="polite">
      {phase === 'open' && <span className="sr">Chave revelada.</span>}
      {moving || phase === 'still' ? <span className={moving ? 'sr' : ''}>{text}</span> :
        <button ref={target} className="action" onClick={action}
          disabled={phase === 'opening' || phase === 'waiting'}>
          {text}
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor"
            strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={phase==='open' ? 'M10 2v15m-6-6 6 6 6-6' : 'M2 10h15m-6-6 6 6-6 6'} />
          </svg>
        </button>}
    </div>}
  </main>
}
createRoot(document.getElementById('root')!).render(<App />)
