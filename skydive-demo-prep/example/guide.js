// Runs inside each person's screen (a frame of stage.html). Two jobs:
// 1. Draw a frame around the next thing to press, with a short label, and tell the stage page when it was pressed.
// 2. Keep this frame's own history. Frames of one page share one browser history, so "back" in one person's screen
//    would otherwise move another person's screen.
// Targets (from scenes.js): {b:'label'} press · {b,last:1} the lowest one · {b,any:1} the label is part of the text ·
// {css:'…',say:'…'} press by selector · {paste:'text',css:'…'} a box to fill · {see:'text'} only look at it ·
// {see,css,job:'name'} look only when the open job has this name: a status of another job never gets the green box
(() => {
  if (window.top === window || window.__guide) return
  window.__guide = true
  const h = history, put = h.replaceState.bind(h), url = () => location.pathname + location.search + location.hash
  const stack = [{ s: h.state, u: url() }]; let at = 0
  h.replaceState = (s, t, u) => { put(s, t, u); stack[at] = { s, u: url() } }
  h.pushState = (s, t, u) => { put(s, t, u); stack.length = ++at; stack[at] = { s, u: url() } }
  h.go = n => { const to = at + (n || 0); if (!n || !stack[to]) return; setTimeout(() => { at = to; put(stack[to].s, '', stack[to].u); dispatchEvent(new PopStateEvent('popstate', { state: stack[to].s })) }) }
  h.back = () => h.go(-1); h.forward = () => h.go(1)

  const CLICK = 'button,a[href],label,[role=button],[role=option],[role=tab],[role=menuitem],[role=checkbox],[role=radio],summary,input[type=checkbox]'
  const clean = s => (s || '').replace(/\s+/g, ' ').replace(/^[\s✓↩+‹]+/, '').trim()
  const shown = e => { const r = e.getBoundingClientRect(); return r.width > 3 && r.height > 3 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[aria-hidden=true][inert],.sr-only') }
  const dialog = () => [...document.querySelectorAll('[role=dialog]')].filter(shown).pop()
  function byText(root, want, t) {
    const hit = s => (t.any || t.see) && !t.job ? clean(s).includes(want) : clean(s) === want // a status must be the whole word: "1/2 done" is not "done"
    let l = t.see ? [] : [...root.querySelectorAll(CLICK)].filter(e => !e.disabled && hit(e.textContent) && shown(e))
    if (!l.length) {
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
      for (let n; (n = w.nextNode());) if (n.data.trim() && n.parentElement && !n.parentElement.closest('script,style')) { let e = n.parentElement; if (!hit(e.textContent)) continue; if (!t.see) e = e.closest(CLICK + ',tr') || e; if (!e.disabled && shown(e)) l.push(e) }
    }
    if (t.any || t.see) l.sort((a, b) => clean(a.textContent).length - clean(b.textContent).length) // the smallest thing that holds the words
    return t.last ? l[l.length - 1] : l[0]
  }
  function find(t) {
    const d = dialog()
    if (t.job && !clean(d?.querySelector('.app-dialog-title')?.textContent).includes(t.job)) return
    for (const root of d && !t.page ? [d, document] : [document]) {
      const e = t.css ? (l => { const e = t.last ? l[l.length - 1] : l[0]; return e && t.see ? byText(e, clean(t.see), t) : e })([...root.querySelectorAll(t.css)].filter(e => shown(e) && (!t.has || e.textContent.includes(t.has)))) : byText(root, clean(t.b || t.see), t)
      if (e) return e
    }
  }
  // really visible: nothing lies over its middle, and it is inside the window
  const open = e => { const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + Math.min(r.height / 2, 60); if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false; const m = document.elementFromPoint(x, y); if (!m) return false; if (e.contains(m)) return true; const q = m.getBoundingClientRect(); return m.contains(e) && q.width * q.height < 6 * r.width * r.height }
  let cur, el, seen = 0, ring, tag, scrolled
  const tell = m => parent.postMessage({ guide: 1, id: cur?.id, ...m }, '*')
  const done = () => { const id = cur.id; cur = null; el = null; draw(); parent.postMessage({ guide: 1, id, done: 1 }, '*') }
  function draw() {
    if (!ring) {
      ring = document.createElement('div'); tag = document.createElement('div')
      ring.id = 'guide-ring'; ring.style.cssText = 'position:fixed;z-index:2147483646;pointer-events:none;border-radius:12px;display:none'
      tag.style.cssText = 'position:fixed;z-index:2147483647;pointer-events:none;display:none;color:#fff;font:700 18px/1.3 "Sukhumvit Set","Noto Sans Thai",Thonburi,sans-serif;padding:5px 12px;border-radius:8px;white-space:nowrap;box-shadow:0 3px 10px #0006'
      const st = document.createElement('style'); st.textContent = '@keyframes gp{50%{box-shadow:0 0 0 9px color-mix(in srgb,var(--gc) 25%,transparent)}}#guide-ring{animation:gp 1s infinite}'
      document.documentElement.append(st, ring, tag)
    }
    if (!cur || !el) { ring.style.display = tag.style.display = 'none'; return }
    const r = el.getBoundingClientRect(), c = cur.see ? '#15803d' : '#e11d48', p = 6
    ring.style.setProperty('--gc', c); ring.style.border = `5px solid ${c}`; ring.style.display = tag.style.display = 'block'
    const L = Math.max(2, r.left - p), T = Math.max(2, r.top - p)
    Object.assign(ring.style, { left: L + 'px', top: T + 'px', width: Math.min(innerWidth - 2, r.right + p) - L + 'px', height: Math.min(innerHeight - 2, r.bottom + p) - T + 'px' })
    tag.style.background = c; tag.textContent = cur.say
    const up = T - tag.offsetHeight - 4
    tag.style.top = (up > 2 ? up : Math.min(innerHeight - tag.offsetHeight - 2, r.bottom + p + 4)) + 'px'
    tag.style.left = Math.max(4, Math.min(innerWidth - tag.offsetWidth - 4, L)) + 'px'
  }
  addEventListener('message', e => {
    if (e.source !== parent || !e.data?.goto) return
    const t = e.data.goto.t
    if (!t) { cur = el = null; draw(); return }
    if (cur?.id !== t.id) { cur = t; el = null; seen = 0; scrolled = 0; look() }
  })
  function look() {
    if (!cur) return
    // the job it asks to open is open already: go on, never put the red box on a title nobody can press
    if (cur.b && !cur.last && clean(dialog()?.querySelector(".app-dialog-title")?.textContent) === clean(cur.b)) return done()
    el = find(cur)
    if (el) {
      if (!open(el)) { if (Date.now() - (scrolled || 0) > 900) { scrolled = Date.now(); el.scrollIntoView({ block: 'center', inline: 'nearest' }) } if (!open(el)) { const e = el; el = null; draw(); el = e; return tell({ found: 0 }) } }
      if (cur.paste && (el.value || '').trim() === cur.paste) { draw(); tell({ found: 1 }); return done() }
      if (cur.see) { seen ||= Date.now(); if (Date.now() - seen > 2500) return done() }
    } else seen = 0
    tell({ found: el ? 1 : 0 }); draw()
  }
  addEventListener('click', e => { if (cur && !cur.see && !cur.paste && el && (el.contains(e.target) || e.target.contains?.(el) && e.target.closest?.(CLICK))) { const id = cur.id; setTimeout(() => { if (cur?.id === id) done() }, 120) } }, true)
  setInterval(() => { if ((document.body?.innerText || '').trim().length > 40) parent.postMessage({ guide: 1, alive: 1 }, '*') }, 1000)
  setInterval(look, 200); addEventListener('scroll', draw, true); addEventListener('resize', draw)
})()
