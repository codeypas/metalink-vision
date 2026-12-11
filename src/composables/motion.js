// Shared animation settings so every motion on the page feels related.
export const easeOut = [0.16, 1, 0.3, 1]
export const easeInOut = [0.65, 0, 0.35, 1]

/** Fade-up props for elements that animate on page load. */
export const fadeUp = (delay = 0, y = 20) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: easeOut },
})

/** Parent + child variants for staggered grids. */
export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}
export const staggerItem = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOut } },
}

/** Pointer handler: sets --mx / --my so the .spotlight CSS can paint a glow at the cursor. */
export function spotlight(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

/** Smooth-scroll to the top, through Lenis when it is running. */
export function scrollToTop() {
  if (window.__lenis) window.__lenis.scrollTo(0)
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

/**
 * Scroll to 0 (top), a "#id" selector or an element. Uses Lenis when running.
 * `offset` keeps the target clear of the fixed header.
 */
export function scrollToTarget(target, { immediate = false, offset = -76 } = {}) {
  const top = target === 0
  const el = top ? null : typeof target === 'string' ? findHash(target) : target
  if (!top && !el) return
  if (window.__lenis) {
    window.__lenis.scrollTo(top ? 0 : el, { offset: top ? 0 : offset, immediate, force: true })
  } else {
    const y = top ? 0 : el.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top: y, behavior: immediate ? 'instant' : 'smooth' })
  }
}

/**
 * Look up "#id" safely. Hashes come from the address bar, so anything can be in them:
 * "#123" or "#a[b" would make querySelector throw and break the page.
 */
export function findHash(hash) {
  try {
    const id = decodeURIComponent(hash.replace(/^#/, ''))
    return id ? document.getElementById(id) : null
  } catch {
    return null
  }
}
