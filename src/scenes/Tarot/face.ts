import { catalogo } from '../../config/tarot-trios'


// Limites da gravura, incluindo numeral e título, em pixels do scan original.
// As margens brancas do scanner variam até entre cartas da mesma edição.
const gravuras:Record<number,number[]> = {
  17: [19, 11, 280, 459],
  18: [0, 14, 263, 468],
  19: [11, 22, 271, 470],
  0: [4, 12, 253, 444],
  1: [8, 7, 263, 447],
  7: [5, 16, 259, 452],
  2: [2, 20, 254, 450],
  9: [12, 7, 273, 458],
  14: [7, 22, 267, 467],
  8: [5, 7, 260, 464],
  11: [3, 17, 266, 470],
  3: [43, 58, 814, 1373],
  10: [2, 17, 262, 467],
  20: [12, 7, 269, 460],
  21: [10, 7, 273, 455],
}

export function createFace(nome:keyof typeof catalogo) {
  const id = catalogo[nome]
  const frame = document.createElement('div')
  frame.className = 'face'
  const image = new Image()
  image.alt = ''
  image.onload = () => {
    const w = image.naturalWidth
    const h = image.naturalHeight
    const [left, top, right, bottom] = gravuras[id] ?? [0, 0, w, h]
    // Uma escala para os dois eixos, dentro do papel de proporção 18:31.
    const scale = Math.min(16.5 / (right - left), 28.2 / (bottom - top))
    image.style.width = 100 * w * scale / 18 + '%'
    image.style.left = 50 - 100 * (left + right) * scale / 36 + '%'
    image.style.top = 50 - 100 * (top + bottom) * scale / 62 + '%'
    const inset = [top / h, 1 - right / w, 1 - bottom / h, left / w]
    image.style.clipPath = 'inset(' + inset.map(n => Math.max(0, n * 100 - .45) + '%').join(' ') + ')'
    frame.append(image)
  }
  image.onerror = () => { frame.textContent = nome }
  image.src = '/assets/tarot/cartas/' + id + '.jpg'
  return frame
}
