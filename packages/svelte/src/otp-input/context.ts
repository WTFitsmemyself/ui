// Attributes that belong to the input, which is what takes focus and is named:
// its `id`, `autofocus`, and every `aria-*` attribute. Only the naming ones were
// listed before, so `aria-busy`, `aria-required` and the rest stayed on the root.
function isInputAttribute(name: string | symbol) {
  return (
    typeof name === "string" &&
    (name === "id" || name === "autofocus" || name.startsWith("aria-"))
  )
}

export { isInputAttribute }
