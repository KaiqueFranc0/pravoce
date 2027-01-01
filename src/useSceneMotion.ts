import { useSyncExternalStore } from 'react'

// A prévia local usa movimento completo. Em produção, seguir o sistema
// salvo quando a pessoa escolhe explicitamente o modo pela URL.
const systemMotion = matchMedia('(prefers-reduced-motion: reduce)')
function subscribeMotion(update: () => void) {
  systemMotion.addEventListener('change', update)
  return () => systemMotion.removeEventListener('change', update)
}

function motionMode() {
  const choice = new URLSearchParams(location.search).get('movimento')
  if (choice === '0') return 'reduced'
  const local = ['localhost','127.0.0.1','[::1]'].includes(location.hostname)
  if (choice === '1' || (local && choice === null)) return 'full'
  return systemMotion.matches ? 'reduced' : 'full'
}

export function useSceneMotion() {
  return useSyncExternalStore(subscribeMotion, motionMode)
}
