/**
 * Imágenes de ejemplo para los carruseles: paisajes simples dibujados en SVG
 * (propios de Zeros; no se usan fotos de terceros).
 */
const palettes = [
  { sky: ['#7f6cff', '#ffb5a7'], sun: '#ffe08a', hills: ['#5b4bd6', '#3d2fa8', '#2a1f7a'] },
  { sky: ['#4fc3f7', '#e1f5fe'], sun: '#fff59d', hills: ['#66bb6a', '#43a047', '#2e7d32'] },
  { sky: ['#ff8a65', '#ffe0b2'], sun: '#fff3e0', hills: ['#8d6e63', '#6d4c41', '#4e342e'] },
  { sky: ['#26c6da', '#b2ebf2'], sun: '#ffffff', hills: ['#00897b', '#00695c', '#004d40'] },
  { sky: ['#ec407a', '#f8bbd0'], sun: '#fff8e1', hills: ['#ab47bc', '#8e24aa', '#6a1b9a'] },
  { sky: ['#1a237e', '#5c6bc0'], sun: '#fffde7', hills: ['#283593', '#1a237e', '#0d1450'] },
  { sky: ['#ffca28', '#fff8e1'], sun: '#ffffff', hills: ['#f57c00', '#e65100', '#bf360c'] },
  { sky: ['#9ccc65', '#f1f8e9'], sun: '#fffde7', hills: ['#558b2f', '#33691e', '#1b5e20'] },
  { sky: ['#78909c', '#eceff1'], sun: '#ffffff', hills: ['#546e7a', '#37474f', '#263238'] },
  { sky: ['#ef5350', '#ffcdd2'], sun: '#fff9c4', hills: ['#c62828', '#8e0000', '#5d0000'] },
  { sky: ['#42a5f5', '#bbdefb'], sun: '#ffffff', hills: ['#1e88e5', '#1565c0', '#0d47a1'] },
  { sky: ['#ab47bc', '#e1bee7'], sun: '#fff8e1', hills: ['#7b1fa2', '#4a148c', '#2a0a55'] },
]

function scene(i: number) {
  const p = palettes[i % palettes.length]!
  const sx = 120 + ((i * 137) % 560)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky[0]}"/><stop offset="1" stop-color="${p.sky[1]}"/></linearGradient></defs>
<rect width="800" height="500" fill="url(#s)"/>
<circle cx="${sx}" cy="150" r="60" fill="${p.sun}" opacity=".9"/>
<path d="M0 330 L140 220 L260 300 L400 180 L540 290 L660 210 L800 300 V500 H0Z" fill="${p.hills[0]}" opacity=".85"/>
<path d="M0 380 L120 310 L250 370 L390 290 L520 360 L650 300 L800 360 V500 H0Z" fill="${p.hills[1]}"/>
<path d="M0 440 C 200 400, 380 470, 560 430 S 760 420, 800 440 V500 H0Z" fill="${p.hills[2]}"/>
</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const slides = Array.from({ length: 12 }, (_, i) => scene(i))
