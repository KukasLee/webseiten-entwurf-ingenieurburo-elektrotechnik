// ===== MENÜ AM HANDY =====
// Wird von der Startseite und der Projektseite benutzt, auf Deutsch und Englisch
const menue = document.getElementById('menue')

function menueSchliessen() {
  if (menue.hidePopover && menue.matches(':popover-open')) menue.hidePopover()
}

// Setzt das X genau dorthin, wo die drei Striche sind. So sieht es aus, als ob sie sich verwandeln.
menue.addEventListener('beforetoggle', ereignis => {
  if (ereignis.newState !== 'open') return
  menue.style.setProperty('--oben', document.querySelector('.auf').getBoundingClientRect().top + 'px')
})

// Schließt sich, wenn man einen Punkt antippt oder das Handy quer dreht
for (const link of menue.querySelectorAll('a')) link.addEventListener('click', menueSchliessen)
matchMedia('(min-width: 761px)').addEventListener('change', menueSchliessen)
