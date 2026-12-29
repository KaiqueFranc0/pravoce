import { createRoot } from 'react-dom/client'
import { Closet } from '../../src/scenes/Dollhouse/Closet'

createRoot(document.querySelector('main')!).render(
  <Closet onDescend={() => document.querySelector('dialog')!.showModal()} />
)
