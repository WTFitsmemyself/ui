// Moves naming and state ARIA attributes from a host element to the input it
// renders, which is what takes focus. A name ending in `*` is a prefix, so
// `aria-*` moves every aria-* attribute, not only the ones listed by name.
function forwardAttributes(
  host: HTMLElement,
  input: HTMLElement,
  names: readonly string[]
) {
  const exact = names.filter((name) => !name.endsWith("*"))
  const prefixes = names
    .filter((name) => name.endsWith("*"))
    .map((name) => name.slice(0, -1))
  const moved = (name: string) =>
    exact.includes(name) || prefixes.some((prefix) => name.startsWith(prefix))
  const move = (keep: boolean) => {
    for (const name of prefixes.length ? host.getAttributeNames() : exact) {
      if (!moved(name)) {
        continue
      }
      const value = host.getAttribute(name)
      if (value === null) {
        continue
      }
      if (!keep || !input.hasAttribute(name)) {
        input.setAttribute(name, value)
      }
      host.removeAttribute(name)
    }
  }
  // An input the author wrote keeps the attributes it already has at first.
  move(true)
  new MutationObserver(() => move(false)).observe(host, {
    ...(prefixes.length
      ? { attributes: true }
      : { attributeFilter: [...names] }),
  })
}

export { forwardAttributes }
