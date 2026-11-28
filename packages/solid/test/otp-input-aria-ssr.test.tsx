// Every aria-* prop goes to OTPInput's input, which is what takes focus and is
// named, not only the naming ones.
import { renderToString } from "@solidjs/web"
import { expect, test } from "vitest"
import { OTPInput, OTPInputGroup, OTPInputSlot } from "../src/otp-input"

function attribute(html: string, opening: string, name: string) {
  const tag = html.match(new RegExp(`${opening}[^>]*>`))?.[0]
  if (!tag) {
    return null
  }
  const found = tag.match(new RegExp(`\\s${name}(?:="([^"]*)")?`))
  return found ? (found[1] ?? "") : null
}

test("every aria-* prop goes to the input, not the root", () => {
  const html = renderToString(() => (
    <OTPInput aria-label="Code" aria-busy aria-required maxLength={4}>
      <OTPInputGroup>
        <OTPInputSlot index={0} />
      </OTPInputGroup>
    </OTPInput>
  ))
  expect(attribute(html, "<input", "aria-label")).toBe("Code")
  expect(attribute(html, "<input", "aria-busy")).not.toBeNull()
  expect(attribute(html, "<input", "aria-required")).not.toBeNull()
  expect(
    attribute(html, '<div[^>]*data-slot="otp-input"', "aria-busy")
  ).toBeNull()
})
