/** The landing page: the wall of posters, the changing headline, the three layouts' pictures and the phone menu. */
const $ = s => document.querySelector(s)
const still = matchMedia('(prefers-reduced-motion: reduce)').matches

// the wall behind the headline
const POSTERS = ['poster-sintel', 'poster-general', 'poster-spring', 'poster-nosferatu', 'show-llama2', 'poster-cosmos', 'poster-friday', 'poster-moon', 'poster-tears', 'poster-carnival', 'poster-bunny', 'show-goat', 'poster-sherlock', 'poster-elephants', 'poster-haunted', 'poster-steamboat', 'show-eat', 'poster-navigator', 'poster-living', 'show-hands']
const COLUMNS = 9
$('.wall').innerHTML = Array.from({ length: COLUMNS }, (_, c) => {
  const own = Array.from({ length: 4 }, (_, r) => `<img src="app/api/images/${POSTERS[(c * 7 + r * 3) % POSTERS.length]}.jpg" alt="">`).join('')
  return `<div>${own}${own}</div>` // twice, so that its slow climb can begin again unseen
}).join('')

// the headline's second line, typed
const typed = $('.typed'), words = typed.dataset.words.split('|')
if (!still) {
  let word = 0, n = words[0].length, back = true
  const step = () => {
    n += back ? -1 : 1
    typed.textContent = words[word].slice(0, n) || '\u200b'
    let wait = back ? 35 : 75
    if (back && n === 0) { back = false; word = (word + 1) % words.length; wait = 300 }
    else if (!back && n === words[word].length) { back = true; wait = 2800 }
    setTimeout(step, wait)
  }
  setTimeout(step, 2800)
}

// the layouts
const tabs = [...document.querySelectorAll('[role=tab]')], shot = $('#shot')
const pick = t => {
  for (const x of tabs) { x.setAttribute('aria-selected', String(x === t)); x.tabIndex = x === t ? 0 : -1 }
  shot.setAttribute('aria-labelledby', t.id)
  shot.querySelector('img').src = `shots/${t.dataset.layout}.jpg`
  shot.querySelector('.says').textContent = t.dataset.text
  shot.querySelector('.open').href = `app/?layout=${t.dataset.layout}#/`
}
tabs.forEach((t, i) => {
  t.onclick = () => pick(t)
  t.onkeydown = e => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (by) { const to = tabs[(i + by + tabs.length) % tabs.length]; pick(to); to.focus() }
  }
})

// the menu on a phone, and a darker header once the page has moved
const burger = $('.burger'), top = $('.top')
const open = on => { burger.setAttribute('aria-expanded', String(on)); top.classList.toggle('open', on) }
burger.onclick = () => open(burger.getAttribute('aria-expanded') !== 'true')
$('#menu').addEventListener('click', e => { if (e.target.closest('a')) open(false) })
document.addEventListener('keydown', e => { if (e.key === 'Escape') open(false) })
const moved = () => top.classList.toggle('solid', scrollY > 30)
addEventListener('scroll', moved, { passive: true })
moved()
