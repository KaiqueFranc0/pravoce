import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Apartment } from '../../src/scenes/NerdApartment/Apartment'

function Demo() {
  const [score,setScore]=useState({win:0,draw:0,loss:0})
  return <Apartment waiting={false} score={score}
    onResult={outcome=>setScore(s=>({...s,[outcome]:s[outcome]+1}))}
    onDescend={()=>document.querySelector('dialog')!.showModal()}/>
}

createRoot(document.querySelector('main')!).render(<Demo/>)
