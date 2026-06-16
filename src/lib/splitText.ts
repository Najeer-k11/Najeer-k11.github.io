/**
 * Lightweight text splitter — wraps each word in a clipping span containing an
 * inner span we can transform. Avoids the paid GSAP SplitText plugin.
 * Returns the inner (animatable) elements.
 */
export const splitWords = (el: HTMLElement): HTMLElement[] => {
  const text = el.textContent ?? ''
  el.textContent = ''
  const inners: HTMLElement[] = []
  text.split(/(\s+)/).forEach((token) => {
    if (token.trim() === '') {
      el.appendChild(document.createTextNode(token))
      return
    }
    const outer = document.createElement('span')
    outer.style.display = 'inline-block'
    outer.style.overflow = 'hidden'
    outer.style.verticalAlign = 'top'
    const inner = document.createElement('span')
    inner.style.display = 'inline-block'
    inner.style.willChange = 'transform'
    inner.textContent = token
    outer.appendChild(inner)
    el.appendChild(outer)
    inners.push(inner)
  })
  return inners
}
