// ===== HELL ODER DUNKEL =====
// Zuerst gilt, was am Gerät eingestellt ist. Wer oben auf Mond oder Sonne tippt, legt es selbst fest.
// Die dunklen Farben stehen in style.css unter FARBEN. Die Datei lädt vor der Seite, damit nichts aufblitzt.
const geraetDunkel = matchMedia('(prefers-color-scheme: dark)')
let farbwahl = null // null = wie am Gerät, sonst 'hell' oder 'dunkel'
let wirdGedruckt = false // auf Papier immer hell, sonst wäre die Schrift kaum lesbar

// Der Browser merkt sich die Wahl. Ist das gesperrt, gilt sie nur bis zum nächsten Seitenwechsel.
try { farbwahl = localStorage.getItem('farbwahl') } catch {}

function istDunkel() {
  if (wirdGedruckt) return false
  return farbwahl ? farbwahl === 'dunkel' : geraetDunkel.matches
}

function farbenAnwenden() {
  document.documentElement.classList.toggle('dunkel', istDunkel())
  document.querySelector('.farbwechsel')?.setAttribute('aria-pressed', istDunkel())
  // Die Zeichnung vom Haus ist eine eigene Datei und muss es extra erfahren
  document.getElementById('haus')?.contentDocument?.documentElement?.classList.toggle('dunkel', istDunkel())
}

farbenAnwenden()
geraetDunkel.addEventListener('change', farbenAnwenden)
addEventListener('beforeprint', () => { wirdGedruckt = true; farbenAnwenden() })
addEventListener('afterprint', () => { wirdGedruckt = false; farbenAnwenden() })

document.addEventListener('DOMContentLoaded', () => {
  farbenAnwenden()
  document.getElementById('haus')?.addEventListener('load', farbenAnwenden)
  document.querySelector('.farbwechsel')?.addEventListener('click', () => {
    farbwahl = istDunkel() ? 'hell' : 'dunkel'
    try { localStorage.setItem('farbwahl', farbwahl) } catch {}
    farbenAnwenden()
  })
})
