// Used by both languages: index.html (English) and de/index.html (German)

// ===== PHONE MENU =====
// Closes when you tap an item or turn the phone sideways
const menu = document.getElementById('menu')

function closeMenu() {
  if (menu.hidePopover && menu.matches(':popover-open')) menu.hidePopover()
}

// Puts the X exactly where the three lines are, so the lines seem to turn into it
menu.addEventListener('beforetoggle', event => {
  if (event.newState !== 'open') return
  menu.style.setProperty('--button-top', document.querySelector('.open').getBoundingClientRect().top + 'px')
})

for (const link of menu.querySelectorAll('a')) link.addEventListener('click', closeMenu)
matchMedia('(min-width: 761px)').addEventListener('change', closeMenu)

// ===== PAST GIGS =====
// Hides gigs that are over. When none are left, a short note replaces list and poster.
const now = new Date()
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, '0')).join('-')
const gigs = [...document.querySelectorAll('#gig-list li')]

for (const gig of gigs) {
  const lastDay = gig.querySelector('time')?.getAttribute('datetime')
  gig.hidden = Boolean(lastDay) && lastDay < today
}
if (gigs.every(gig => gig.hidden)) {
  document.getElementById('poster').hidden = true
  document.getElementById('no-gigs').hidden = false
}

// ===== PLAYERS =====
// Replaces the button or picture with the real player, but only after a tap
for (const link of document.querySelectorAll('[data-embed]')) {
  link.addEventListener('click', event => {
    event.preventDefault()
    const player = document.createElement('iframe')
    player.src = link.dataset.embed
    player.title = link.dataset.title
    player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'
    player.className = link.classList.contains('video') ? 'video-player' : 'music-player'
    link.replaceWith(player)
    player.focus({ preventScroll: true })
  })
}
