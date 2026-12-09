// Animace a drobnosti webu. Bez závislostí, respektuje „omezit pohyb“.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

  // lišta po odscrollování ztmavne
  const top = document.querySelector('[data-top]')
  const onScroll = () => top && top.classList.toggle('scrolled', scrollY > 24)
  addEventListener('scroll', onScroll, { passive: true }); onScroll()

  // menu: zavřít kliknutím mimo nebo Esc
  const menu = document.querySelector('.menu')
  document.addEventListener('click', (e) => { if (menu?.open && !menu.contains(e.target)) menu.open = false })
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu) menu.open = false })
  // na počítači se menu otevře najetím myši, na dotykovém displeji klepnutím
  if (menu && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let t
    menu.addEventListener('pointerenter', () => { clearTimeout(t); menu.open = true })
    menu.addEventListener('pointerleave', () => { t = setTimeout(() => { menu.open = false }, 220) })
    menu.querySelector('summary').addEventListener('click', (e) => { if (menu.open) e.preventDefault() })
  }

  // postupné odhalování při scrollu
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
  document.querySelectorAll('[data-reveal], .log').forEach((el) => io.observe(el))

  // obrázky se plynule zaostří, až se načtou
  document.querySelectorAll('img.lazy').forEach((img) => {
    const done = () => img.classList.add('loaded')
    if (img.complete && img.naturalWidth) done(); else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }) }
  })

  // terminál v úvodu: text se „napíše“
  document.querySelectorAll('[data-type]').forEach((el) => {
    const text = el.dataset.type
    if (reduce) { el.textContent = text; return }
    let i = 0
    const tick = () => { el.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(tick, 28 + Math.random() * 55) }
    setTimeout(tick, 500)
  })

  // světlo pod kurzorem na dlaždicích
  document.querySelectorAll('.tile').forEach((t) => {
    t.addEventListener('pointermove', (e) => {
      const r = t.getBoundingClientRect()
      t.style.setProperty('--mx', `${e.clientX - r.left}px`); t.style.setProperty('--my', `${e.clientY - r.top}px`)
    })
  })

  // obrázky v textu projektu: klik otevře galerii se zoomem (wa-lightbox kolem celé stránky)
  document.querySelectorAll('.page-lb .prose img').forEach((img) => {
    if (img.closest('a, wa-lightbox-item')) return
    const it = document.createElement('wa-lightbox-item')
    it.setAttribute('src', img.currentSrc || img.src)
    if (img.alt) it.setAttribute('caption', img.alt)
    if (img.naturalWidth || img.getAttribute('width')) { it.setAttribute('width', img.naturalWidth || img.getAttribute('width')); it.setAttribute('height', img.naturalHeight || img.getAttribute('height')) }
    img.replaceWith(it); it.appendChild(img)
  })

  // popisek pod carouselem podle aktuálního snímku
  document.querySelectorAll('[data-captions]').forEach((wrap) => {
    const car = wrap.querySelector('wa-carousel'), cap = wrap.querySelector('.cap')
    const items = [...wrap.querySelectorAll('wa-carousel-item')]
    const show = (i) => { const it = items[i]; if (it && cap) cap.innerHTML = it.dataset.caption || '' }
    car?.addEventListener('wa-slide-change', (e) => show(e.detail.index)); show(0)
  })

  // počet karet v karuselu „Další projekty“ podle šířky
  const more = document.querySelector('.more wa-carousel')
  if (more) {
    const fit = () => more.setAttribute('slides-per-page', innerWidth < 640 ? 1 : innerWidth < 980 ? 2 : 3)
    fit(); addEventListener('resize', fit, { passive: true })
  }

  // ---------- přehrávaný chat s Claude Code ----------
  const wait = (ms) => new Promise((r) => setTimeout(r, ms))
  const SPIN = ['·', '✢', '✳', '✶', '✻', '✽']
  const THINK = ['Přemýšlím…', 'Čtu kód…', 'Plánuju…', 'Píšu…']
  function spinner(box, on) {
    const st = box.querySelector('.cc-status'); if (!st) return
    clearInterval(box._spin)
    if (!on) { st.textContent = ''; return }
    let k = 0; const word = THINK[Math.floor(Math.random() * THINK.length)]
    box._spin = setInterval(() => { st.textContent = `${SPIN[k++ % SPIN.length]} ${word}` }, 110)
  }
  async function play(box, lines) {
    box.classList.add('playing')
    lines.forEach((li) => li.classList.remove('shown'))
    for (const li of lines) {
      if (!box.isConnected) return
      if (li.classList.contains('m-ja')) {
        const tx = li.querySelector('.tx'), full = tx.dataset.full ?? (tx.dataset.full = tx.textContent)
        li.style.minHeight = li.offsetHeight + 'px'
        tx.textContent = ''; li.classList.add('shown', 'typing')
        for (let i = 1; i <= full.length; i++) { tx.textContent = full.slice(0, i); await wait(12 + Math.random() * 26) }
        li.classList.remove('typing'); li.style.minHeight = ''
        spinner(box, true); await wait(900 + Math.random() * 500); spinner(box, false)
      } else {
        li.classList.add('shown')
        await wait(li.classList.contains('m-ai') ? 650 : li.classList.contains('m-cas') ? 500 : 420)
      }
    }
    box.classList.remove('playing'); box.classList.add('done')
  }
  document.querySelectorAll('[data-chat]').forEach((box) => {
    const lines = [...box.querySelectorAll('.cc-log > li')]
    const replay = box.querySelector('.cc-replay')
    if (reduce) { lines.forEach((li) => li.classList.add('shown')); return }
    const bar = box.querySelector('.cc-bar'); if (bar && !bar.querySelector('.cc-status')) { const st = document.createElement('span'); st.className = 'cc-status'; bar.insertBefore(st, replay) }
    const start = () => play(box, lines).then(() => { if (replay) replay.hidden = false })
    replay?.addEventListener('click', () => { replay.hidden = true; start() })
    const o = new IntersectionObserver((en) => { if (en[0].isIntersecting) { o.disconnect(); start() } }, { threshold: 0.3 })
    o.observe(box)
  })

  // ---------- meteostanice: náhodná ukázka dotazu na data ----------
  const ask = document.querySelector('[data-ask]')
  if (!ask) return
  const btn = ask.querySelector('[data-ask-btn]'), log = ask.querySelector('.cc-log')
  const scenarios = [...ask.querySelectorAll('template[data-scenario]')]
  let last = -1, busy = false
  btn?.addEventListener('click', async () => {
    if (busy || !scenarios.length) return; busy = true; btn.disabled = true
    let k; do { k = Math.floor(Math.random() * scenarios.length) } while (scenarios.length > 1 && k === last)
    last = k
    log.innerHTML = ''
    log.appendChild(scenarios[k].content.cloneNode(true))
    const lines = [...log.children]
    if (reduce) lines.forEach((l) => l.classList.add('shown')); else await play(ask, lines)
    btn.textContent = 'Zeptat se na něco jiného'; btn.disabled = false; busy = false
  })
})()
