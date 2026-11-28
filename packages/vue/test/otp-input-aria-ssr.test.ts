// @vitest-environment node
// Every aria-* attribute goes to OTPInput's input, which is what takes focus
// and is named, not only the naming ones.
import { renderToString } from "@vue/server-renderer"
import { expect, test } from "vitest"
import { createSSRApp, h } from "vue"
import { OTPInput, OTPInputGroup, OTPInputSlot } from "../src/otp-input"

test("every aria-* attribute goes to the input, not the root", async () => {
  const html = await renderToString(
    createSSRApp(() =>
      h(
        OTPInput,
        {
          "aria-label": "Code",
          "aria-busy": true,
          "aria-required": true,
          maxLength: 4,
        },
        () => [h(OTPInputGroup, null, () => [h(OTPInputSlot, { index: 0 })])]
      )
    )
  )
  const input = html.match(/<input[^>]*>/)?.[0] ?? ""
  expect(input).toContain('aria-label="Code"')
  expect(input).toContain("aria-busy")
  // No other element carries the aria-* attribute.
  expect(html.replace(input, "")).not.toContain("aria-busy")
})
