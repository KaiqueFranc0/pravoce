import { useEffect, useRef, useState } from 'react'
import type { createGift } from './gift'

type Pose = 'closed' | 'opening' | 'open'

export function Present({ pose }: { pose: Pose }) {
  const surface = useRef<HTMLCanvasElement>(null)
  const show = useRef<Awaited<ReturnType<typeof createGift>> | null>(null)
  const [ready, setReady] = useState(false)
  const [missing, setMissing] = useState(false)
  const [useBackup, setUseBackup] = useState(false)
  // Keep the same renderer throughout an opening, even if the GLB loads mid-way.
  if (pose === 'opening' && !ready && !useBackup) setUseBackup(true)
  const live = ready && !(pose === 'opening' && useBackup)
  useEffect(() => {
    const canvas = surface.current!
    const controller = new AbortController()
    const { signal } = controller
    function fallback() {
      controller.abort()
      show.current = null
      setReady(false)
    }
    canvas.addEventListener('webglcontextlost', fallback, { signal })
    import('./gift').then(({ createGift }) => createGift(canvas, signal)).then(draw => {
      if (!signal.aborted) {
        show.current = draw
        setReady(true)
      }
    }).catch(fallback)
    return () => controller.abort()
  }, [])
  useEffect(() => { if (live) show.current?.(pose) }, [live, pose])
  return <div className="present" aria-hidden="true" data-render={live ? 'glb' : 'poster'}>
    <canvas ref={surface} style={{ opacity: live ? 1 : 0 }} />
    {!live && !missing && <img alt="" onError={() => setMissing(true)}
      src={`/assets/rooftop/${pose}.webp`} />}
    {missing && !live && <span>{pose === 'open' ? 'Chave revelada' : 'Presente'}</span>}
  </div>
}
